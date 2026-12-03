CREATE TABLE room_replays (
  room_id TEXT NOT NULL,
  turn INTEGER NOT NULL,
  clip TEXT NOT NULL,
  PRIMARY KEY (room_id, turn)
);
