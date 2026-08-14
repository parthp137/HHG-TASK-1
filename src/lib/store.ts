import { create } from "zustand";

export type Format = "frame" | "card";
export type Mode = "solo" | "squad";

export interface CropSettings {
  crop: { x: number; y: number };
  zoom: number;
  aspect: number;
}

export interface BuilderDetails {
  name: string;
  role: string;
  title: string;
  handle: string;
  motto: string;
  squadName: string;
  teammateName: string;
  teammateRole: string;
}

export type RingTheme = "sunburst" | "cyber" | "arambol" | "heritage" | "anjuna" | "classic" | "night" | "punch";

export type CardTheme = "sunburst" | "arambol" | "cyber" | "heritage" | "anjuna";

export type StickerId = "palm" | "sun" | "stamp" | "starfish" | "wave";

export interface FrameOptions {
  stickers: StickerId[];
  nameOnCollar: string;
  bgColor: "transparent" | "white" | "green" | "sunset";
}

export interface StepState {
  current: number;
  total: number;
}

interface GeneratorState {
  format: Format;
  mode: Mode;
  rawImageFile: File | null;
  rawImageUrl: string | null;
  croppedImageUrl: string | null;
  cropSettings: CropSettings;
  builderDetails: BuilderDetails;
  ringTheme: RingTheme;
  frameOptions: FrameOptions;
  cardTheme: CardTheme;
  showLanyard: boolean;
  showSamplePreview: boolean;
  showXPreview: boolean;
  step: StepState;
  setFormat: (format: Format) => void;
  setMode: (mode: Mode) => void;
  setRawImage: (file: File) => void;
  setRawImageUrl: (url: string | null) => void;
  setCroppedImageUrl: (url: string | null) => void;
  setCropSettings: (partial: Partial<CropSettings>) => void;
  setBuilderDetails: (partial: Partial<BuilderDetails>) => void;
  setRingTheme: (theme: RingTheme) => void;
  setFrameOptions: (options: Partial<FrameOptions>) => void;
  setCardTheme: (theme: CardTheme) => void;
  setShowLanyard: (show: boolean) => void;
  setShowSamplePreview: (show: boolean) => void;
  setShowXPreview: (show: boolean) => void;
  setStep: (step: StepState) => void;
  reset: () => void;
}

const initialCropSettings: CropSettings = {
  crop: { x: 0, y: 0 },
  zoom: 1,
  aspect: 1,
};

const initialBuilderDetails: BuilderDetails = {
  name: "",
  role: "",
  title: "GOA GROWTH HACKER",
  handle: "",
  motto: "Less Noise. More Signal.",
  squadName: "",
  teammateName: "",
  teammateRole: "",
};

const initialFrameOptions: FrameOptions = {
  stickers: ["palm", "sun"],
  nameOnCollar: "",
  bgColor: "transparent",
};

const initialStepState: StepState = {
  current: 1,
  total: 5,
};

export const useGeneratorStore = create<GeneratorState>((set, get) => ({
  format: "card",
  mode: "solo",
  rawImageFile: null,
  rawImageUrl: null,
  croppedImageUrl: null,
  cropSettings: initialCropSettings,
  builderDetails: initialBuilderDetails,
  ringTheme: "classic",
  frameOptions: initialFrameOptions,
  cardTheme: "sunburst",
  showLanyard: true,
  showSamplePreview: false,
  showXPreview: false,
  step: initialStepState,
  setFormat: (format) => {
    set({
      format,
      cropSettings: {
        ...initialCropSettings,
        aspect: 1,
      },
    });
  },
  setMode: (mode) => set({ mode }),
  setRawImage: (file) => {
    const prev = get().rawImageUrl;
    if (prev) URL.revokeObjectURL(prev);
    const prevCropped = get().croppedImageUrl;
    if (prevCropped) URL.revokeObjectURL(prevCropped);
    const url = URL.createObjectURL(file);
    set({
      rawImageFile: file,
      rawImageUrl: url,
      croppedImageUrl: null,
      cropSettings: {
        ...initialCropSettings,
        aspect: 1,
      },
    });
  },
  setRawImageUrl: (url) =>
    set((state) => {
      if (state.rawImageUrl) URL.revokeObjectURL(state.rawImageUrl);
      return { rawImageUrl: url };
    }),
  setCroppedImageUrl: (url) => set({ croppedImageUrl: url }),
  setCropSettings: (partial) =>
    set((state) => ({
      cropSettings: { ...state.cropSettings, ...partial },
    })),
  setBuilderDetails: (partial) =>
    set((state) => ({
      builderDetails: { ...state.builderDetails, ...partial },
    })),
  setRingTheme: (ringTheme) => set({ ringTheme }),
  setFrameOptions: (options) =>
    set((state) => ({
      frameOptions: { ...state.frameOptions, ...options },
    })),
  setCardTheme: (cardTheme) => set({ cardTheme }),
  setShowLanyard: (showLanyard) => set({ showLanyard }),
  setShowSamplePreview: (showSamplePreview) => set({ showSamplePreview }),
  setShowXPreview: (showXPreview) => set({ showXPreview }),
  setStep: (step) => set({ step }),
  reset: () => {
    const state = get();
    if (state.rawImageUrl) URL.revokeObjectURL(state.rawImageUrl);
    if (state.croppedImageUrl) URL.revokeObjectURL(state.croppedImageUrl);
    set({
      format: "card",
      mode: "solo",
      rawImageFile: null,
      rawImageUrl: null,
      croppedImageUrl: null,
      cropSettings: initialCropSettings,
      builderDetails: initialBuilderDetails,
      ringTheme: "sunburst",
      frameOptions: initialFrameOptions,
      cardTheme: "sunburst",
      showLanyard: true,
      showSamplePreview: false,
      showXPreview: false,
      step: initialStepState,
    });
  },
}));

