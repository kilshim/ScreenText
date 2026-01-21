export interface PrompterSettings {
  scrollSpeed: number; // 0 to 100
  fontSize: number; // in pixels
  lineHeight: number; // multiplier
  marginPercentage: number; // 0 to 40%
  isMirroredX: boolean; // For beam splitters
  isMirroredY: boolean; // For specific setups
  opacity: number; // 0 to 1
  bgColor: string;
  textColor: string;
  chromaKeyMode: boolean; // Forces green background
}

export interface AppState {
  script: string;
  isPlaying: boolean;
  isEditing: boolean;
  settings: PrompterSettings;
}

export const DEFAULT_SCRIPT = `GhostPrompter에 오신 것을 환영합니다.

이것은 녹화를 시작하는 데 도움이 되는 샘플 스크립트입니다.

1. 왼쪽 에디터에 대본을 입력하거나 붙여넣으세요.
2. 하단 설정에서 스크롤 속도와 글자 크기를 조절하세요.
3. 스페이스바(SPACE)를 눌러 스크롤을 시작하거나 멈출 수 있습니다.
4. ESC 키를 누르면 스크롤이 초기화됩니다.
5. 재생 중에 위/아래(↑/↓) 화살표 키로 속도를 조절할 수 있습니다.

이 도구는 OBS 송출 화면에 자막 UI가 노출되지 않도록 설계되었습니다.
크로마키 모드(모니터 아이콘)를 켜서 텍스트만 영상에 합성하거나, 듀얼 모니터 환경에서 창 캡처를 활용하세요.

성공적인 방송 되시길 바랍니다!
`;

export const DEFAULT_SETTINGS: PrompterSettings = {
  scrollSpeed: 2,
  fontSize: 48,
  lineHeight: 1.5,
  marginPercentage: 10,
  isMirroredX: false,
  isMirroredY: false,
  opacity: 0.9,
  bgColor: '#020617', // slate-950
  textColor: '#f1f5f9', // slate-100
  chromaKeyMode: false,
};