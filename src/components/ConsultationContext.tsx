"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

interface ConsultationContextValue {
  isOpen: boolean;
  selectedCourse: string;
  setSelectedCourse: (course: string) => void;
  openModal: (course?: string) => void;
  closeModal: () => void;
}

const ConsultationContext = createContext<ConsultationContextValue | undefined>(undefined);

export function ConsultationProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("General Counselling");

  const openModal = useCallback((course?: string) => {
    setSelectedCourse(course ?? "General Counselling");
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <ConsultationContext.Provider
      value={{ isOpen, selectedCourse, setSelectedCourse, openModal, closeModal }}
    >
      {children}
    </ConsultationContext.Provider>
  );
}

export function useConsultation() {
  const ctx = useContext(ConsultationContext);
  if (!ctx) {
    throw new Error("useConsultation must be used inside ConsultationProvider");
  }
  return ctx;
}
