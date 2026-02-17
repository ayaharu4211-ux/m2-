
export interface BeamMember {
  id: string;
  name: string;
  height: number; // mm
  width: number;  // mm
  length: number; // mm (Stored as mm now)
  quantity: number;
  unitPrice: number;    // yen/m2
  areaPerPiece: number; // m2
  totalArea: number;    // m2
  totalCost: number;    // yen
  createdAt: number;
}

export interface SummaryStats {
  totalCount: number;
  totalQuantity: number;
  totalArea: number;
  totalCost: number;
}
