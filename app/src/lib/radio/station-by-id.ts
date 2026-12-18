import { STATIONS } from "./stations";

const byId = new Map(STATIONS.map((station) => [station.id, station]));

export function stationById(id: string | null) {
  return id ? (byId.get(id) ?? null) : null;
}
