import { create } from "zustand";

export type Format = "frame" | "card";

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
}

export type RingTheme = "classic" | "night" | "punch";

export type CardTheme = "sunset" | "beach" | "parchment" | "hhgoa24";

export type StickerId = "palm" | "sun" | "stamp" | "starfish";

export interface FrameOptions {
  stickers: StickerId[];
  nameOnCollar: string;
  bgColor: "transparent" | "white" | "green";
}

export interface StepState {
  current: number;
  total: number;
}

interface GeneratorState {
  format: Format;
  rawImageFile: File | null;
  rawImageUrl: string | null;
  croppedImageUrl: string | null;
  cropSettings: CropSettings;
  builderDetails: BuilderDetails;
  ringTheme: RingTheme;
  frameOptions: FrameOptions;
  cardTheme: CardTheme;
  showSamplePreview: boolean;
  showXPreview: boolean;
  step: StepState;
  setFormat: (format: Format) => void;
  setRawImage: (file: File) => void;
  setRawImageUrl: (url: string | null) => void;
  setCroppedImageUrl: (url: string | null) => void;
  setCropSettings: (partial: Partial<CropSettings>) => void;
  setBuilderDetails: (partial: Partial<BuilderDetails>) => void;
  setRingTheme: (theme: RingTheme) => void;
  setFrameOptions: (options: Partial<FrameOptions>) => void;
  setCardTheme: (theme: CardTheme) => void;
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
  title: "BUILDER",
  handle: "",
};

const initialFrameOptions: FrameOptions = {
  stickers: ["palm", "sun"],
  nameOnCollar: "",
  bgColor: "transparent",
};

const initialStepState: StepState = {
  current: 1,
  total: 3,
};

export const useGeneratorStore = create<GeneratorState>((set, get) => ({
  format: "frame",
  rawImageFile: null,
  rawImageUrl: null,
  croppedImageUrl: null,
  cropSettings: initialCropSettings,
  builderDetails: initialBuilderDetails,
  ringTheme: "classic",
  frameOptions: initialFrameOptions,
  cardTheme: "sunset",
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
      step: { current: format === "frame" ? 2 : 2, total: 3 },
    });
  },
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
      step: { current: 2, total: 3 },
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
  setShowSamplePreview: (showSamplePreview) => set({ showSamplePreview }),
  setShowXPreview: (showXPreview) => set({ showXPreview }),
  setStep: (step) => set({ step }),
  reset: () => {
    const state = get();
    if (state.rawImageUrl) URL.revokeObjectURL(state.rawImageUrl);
    if (state.croppedImageUrl) URL.revokeObjectURL(state.croppedImageUrl);
    set({
      format: "frame",
      rawImageFile: null,
      rawImageUrl: null,
      croppedImageUrl: null,
      cropSettings: initialCropSettings,
      builderDetails: initialBuilderDetails,
      ringTheme: "classic",
      frameOptions: initialFrameOptions,
      cardTheme: "sunset",
      showSamplePreview: false,
      showXPreview: false,
      step: initialStepState,
    });
  },
}));
