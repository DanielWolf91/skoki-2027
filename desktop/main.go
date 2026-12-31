package main

import (
	"context"
	"embed"
	"encoding/json"
	"io/fs"
	"mime"
	"net"
	"net/http"
	"os"
	"os/exec"
	"path"
	"path/filepath"
	"runtime"
	"strconv"
	"strings"
	"sync/atomic"
	"time"
)

//go:embed all:dist
var embeddedFiles embed.FS

const (
	preferredPort = 27027
	appSignature  = "skoki-2027"
)

func registerMimeTypes() {
	_ = mime.AddExtensionType(".js", "text/javascript; charset=utf-8")
	_ = mime.AddExtensionType(".mjs", "text/javascript; charset=utf-8")
	_ = mime.AddExtensionType(".css", "text/css; charset=utf-8")
	_ = mime.AddExtensionType(".html", "text/html; charset=utf-8")
	_ = mime.AddExtensionType(".json", "application/json; charset=utf-8")
	_ = mime.AddExtensionType(".webmanifest", "application/manifest+json; charset=utf-8")
	_ = mime.AddExtensionType(".wasm", "application/wasm")
	_ = mime.AddExtensionType(".ktx2", "image/ktx2")
	_ = mime.AddExtensionType(".webp", "image/webp")
	_ = mime.AddExtensionType(".png", "image/png")
	_ = mime.AddExtensionType(".svg", "image/svg+xml")
	_ = mime.AddExtensionType(".ico", "image/x-icon")
	_ = mime.AddExtensionType(".mp3", "audio/mpeg")
	_ = mime.AddExtensionType(".bin", "application/octet-stream")
}

func probeExistingInstance(port int) bool {
	client := &http.Client{Timeout: 320 * time.Millisecond}
	resp, err := client.Get("http://127.0.0.1:" + strconv.Itoa(port) + "/api/desktop/ping")
	if err != nil {
		return false
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return false
	}
	var payload struct {
		App string `json:"app"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&payload); err != nil {
		return false
	}
	return payload.App == appSignature
}

func bindLocalListener() (net.Listener, int, error) {
	for port := preferredPort; port <= preferredPort+8; port++ {
		ln, err := net.Listen("tcp", "127.0.0.1:"+strconv.Itoa(port))
		if err == nil {
			return ln, port, nil
		}
	}
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		return nil, 0, err
	}
	return ln, ln.Addr().(*net.TCPAddr).Port, nil
}

func findChromiumBrowser() string {
	if runtime.GOOS != "windows" {
		for _, bin := range []string{"google-chrome", "chromium", "chromium-browser", "microsoft-edge"} {
			if p, err := exec.LookPath(bin); err == nil {
				return p
			}
		}
		return ""
	}
	roots := []string{
		os.Getenv("ProgramFiles(x86)"),
		os.Getenv("ProgramFiles"),
		os.Getenv("LOCALAPPDATA"),
	}
	relatives := []string{
		`Microsoft\Edge\Application\msedge.exe`,
		`Google\Chrome\Application\chrome.exe`,
		`BraveSoftware\Brave-Browser\Application\brave.exe`,
	}
	for _, rel := range relatives {
		for _, root := range roots {
			if root == "" {
				continue
			}
			candidate := filepath.Join(root, rel)
			if info, err := os.Stat(candidate); err == nil && !info.IsDir() {
				return candidate
			}
		}
	}
	return ""
}

func profileDirectory() string {
	base := os.Getenv("LOCALAPPDATA")
	if base == "" {
		if dir, err := os.UserConfigDir(); err == nil {
			base = dir
		} else {
			base = os.TempDir()
		}
	}
	dir := filepath.Join(base, "SKOKI2027", "Profile")
	_ = os.MkdirAll(dir, 0o755)
	return dir
}

func launchAppWindow(url string) *exec.Cmd {
	browser := findChromiumBrowser()
	if browser != "" {
		args := []string{
			"--app=" + url,
			"--user-data-dir=" + profileDirectory(),
			"--window-size=1600,920",
			"--start-maximized",
			"--no-first-run",
			"--no-default-browser-check",
			"--disable-features=Translate,msEdgeSidebarV2",
			"--autoplay-policy=no-user-gesture-required",
		}
		cmd := exec.Command(browser, args...)
		if err := cmd.Start(); err == nil {
			return cmd
		}
	}
	if runtime.GOOS == "windows" {
		cmd := exec.Command("rundll32", "url.dll,FileProtocolHandler", url)
		_ = cmd.Start()
		return cmd
	}
	if p, err := exec.LookPath("xdg-open"); err == nil {
		cmd := exec.Command(p, url)
		_ = cmd.Start()
		return cmd
	}
	return nil
}

func main() {
	registerMimeTypes()

	if probeExistingInstance(preferredPort) {
		_ = launchAppWindow("http://127.0.0.1:" + strconv.Itoa(preferredPort) + "/?desktop=1")
		return
	}

	subFS, err := fs.Sub(embeddedFiles, "dist")
	if err != nil {
		os.Exit(1)
	}

	ln, port, err := bindLocalListener()
	if err != nil {
		os.Exit(1)
	}

	var lastBeat atomic.Int64
	var seenBeat atomic.Bool
	lastBeat.Store(time.Now().UnixNano())
	quitCh := make(chan struct{}, 1)

	fileServer := http.FileServer(http.FS(subFS))
	mux := http.NewServeMux()

	mux.HandleFunc("/api/desktop/ping", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		w.Header().Set("Cache-Control", "no-store")
		_, _ = w.Write([]byte(`{"app":"skoki-2027","ok":true}`))
	})

	mux.HandleFunc("/api/desktop/heartbeat", func(w http.ResponseWriter, r *http.Request) {
		lastBeat.Store(time.Now().UnixNano())
		seenBeat.Store(true)
		w.Header().Set("Cache-Control", "no-store")
		w.WriteHeader(http.StatusNoContent)
	})

	mux.HandleFunc("/api/desktop/quit", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "no-store")
		w.WriteHeader(http.StatusNoContent)
		select {
		case quitCh <- struct{}{}:
		default:
		}
	})

	mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		lastBeat.Store(time.Now().UnixNano())
		clean := path.Clean(r.URL.Path)
		if clean == "/" || clean == "/index.html" || clean == "/sw.js" || clean == "/records.json" || clean == "/multiplayer-config.json" {
			w.Header().Set("Cache-Control", "no-cache")
		} else if strings.HasPrefix(clean, "/game-assets/") {
			w.Header().Set("Cache-Control", "public, max-age=3600")
		}
		ext := strings.ToLower(path.Ext(clean))
		if ext != "" {
			if ct := mime.TypeByExtension(ext); ct != "" {
				w.Header().Set("Content-Type", ct)
			}
		}
		fileServer.ServeHTTP(w, r)
	})

	srv := &http.Server{
		Handler:           mux,
		ReadHeaderTimeout: 10 * time.Second,
	}

	go func() {
		_ = srv.Serve(ln)
	}()

	appURL := "http://127.0.0.1:" + strconv.Itoa(port) + "/?desktop=1"
	startedAt := time.Now()
	cmd := launchAppWindow(appURL)

	procDone := make(chan time.Duration, 1)
	if cmd != nil {
		go func() {
			_ = cmd.Wait()
			procDone <- time.Since(startedAt)
		}()
	}

	// Lifecycle monitor: exits cleanly when user clicks "Wyjdź", closes the dedicated app window,
	// or when the fallback browser tab has been closed (no heartbeat for 120s).
	go func() {
		var delegated bool
		ticker := time.NewTicker(2 * time.Second)
		defer ticker.Stop()
		for {
			select {
			case life := <-procDone:
				if life >= 4*time.Second {
					// Dedicated browser window ran and was closed by the user.
					cutoff := time.Now().UnixNano()
					time.Sleep(1800 * time.Millisecond)
					if lastBeat.Load() <= cutoff {
						select {
						case quitCh <- struct{}{}:
						default:
						}
						return
					}
				}
				delegated = true
			case <-ticker.C:
				idle := time.Since(time.Unix(0, lastBeat.Load()))
				if !seenBeat.Load() && idle > 90*time.Second {
					select {
					case quitCh <- struct{}{}:
					default:
					}
					return
				}
				if delegated && seenBeat.Load() && idle > 125*time.Second {
					select {
					case quitCh <- struct{}{}:
					default:
					}
					return
				}
			}
		}
	}()

	<-quitCh
	time.Sleep(120 * time.Millisecond)
	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancel()
	_ = srv.Shutdown(ctx)
}
