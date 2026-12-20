import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Biblioteca e fontes oficiais | NHAMPULE",
  description: "Ligações para fontes oficiais de legislação e informação jurídica de Moçambique.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
