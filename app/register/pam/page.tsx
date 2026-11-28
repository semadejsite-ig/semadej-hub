import { RegistrationForm } from "@/components/registration/RegistrationForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Curso de Missões | SEMADEJ Online",
    description: "Inscrição para o Curso de Missões (Material didático EMAD)",
};

export default function PamRegisterPage() {
    return (
        <RegistrationForm
            courseType="PAM"
            badge="Material Didático EMAD • Inscrições 2026"
            title="Curso de Missões"
            subtitle="Formação Missionária da Assembleia de Deus (Baseada na grade EMAD)"
            courseDisplayName="Curso de Missões (Material EMAD)"
        />
    );
}
