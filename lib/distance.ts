type Point = { latitude: number; longitude: number }

const METERS_PER_DEGREE = 111_320

// 浅草周辺の狭い範囲なので平面近似の直線距離(m)
export const distanceMeters = (a: Point, b: Point): number =>
  Math.hypot(
    a.latitude - b.latitude,
    (a.longitude - b.longitude) * Math.cos((a.latitude * Math.PI) / 180)
  ) * METERS_PER_DEGREE
