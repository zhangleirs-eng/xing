export interface OverlayField {
  id: string;
  name: string;
  value: string;
  defaultValue: string;
  x: number; // percentage from left
  y: number; // percentage from top
  width: number; // percentage width
  height: number; // percentage height
  fontSize: number; // container-width percentage (cqw)
  color: string; // Tailwind color class or hex
  fontWeight: string; // font weight rules
  align: 'left' | 'center' | 'right';
  badgeType: 'red' | 'purple' | 'gray' | 'none';
}

export interface ConfigState {
  fields: Record<string, OverlayField>;
  bgImage: string | null;
  bgOpacity: number;
  showRedBoxes: boolean;
  activeTab: 'edit' | 'position' | 'assets';
}
