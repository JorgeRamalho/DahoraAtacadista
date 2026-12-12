import type { Metadata } from "next";
import { HomeCadastro } from "@/components/home/HomeCadastro";

export const metadata: Metadata = {
  title: "Solicitação — Cadastro do Dahora Card",
  description:
    "Preencha o formulário completo e solicite seu Dahora Card. Dados gravados com segurança; cartão digital na Área do Cliente.",
};

export default function CadastroPage() {
  return <HomeCadastro />;
}