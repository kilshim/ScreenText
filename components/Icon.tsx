import React from 'react';
import { 
  Play, 
  Pause, 
  Settings, 
  Type, 
  MoveHorizontal, 
  MoveVertical, 
  Monitor, 
  Edit3, 
  Maximize2,
  RefreshCw,
  Eye,
  EyeOff,
  Palette,
  Trash2,
  FolderOpen,
  AlignLeft,
  Hand,
  X,
  Upload
} from 'lucide-react';

export const Icons = {
  Play,
  Pause,
  Settings,
  Type,
  FlipX: MoveHorizontal,
  FlipY: MoveVertical,
  Monitor,
  Edit: Edit3,
  Fullscreen: Maximize2,
  Reset: RefreshCw,
  Show: Eye,
  Hide: EyeOff,
  Color: Palette,
  Trash: Trash2,
  Folder: FolderOpen,
  AlignLeft,
  Hand,
  X,
  Upload
};

export type IconName = keyof typeof Icons;

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
  fill?: string;
}

export const Icon: React.FC<IconProps> = ({ name, size = 20, className, fill }) => {
  const LucideIcon = Icons[name];
  return <LucideIcon size={size} className={className} fill={fill} />;
};