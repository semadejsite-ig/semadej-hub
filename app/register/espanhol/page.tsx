import { RegistrationForm } from "@/components/registration/RegistrationForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Curso de Espanhol | SEMADEJ Online",
    description: "Inscrição para o Curso de Espanhol voltado a missões transculturais",
};

export default function EspanholRegisterPage() {
    return (
        <RegistrationForm
            courseType="ESPANHOL"
            badge="ESPANHOL • Missões Transculturais"
            title="Curso de Espanhol"
            subtitle="Capacitação linguística para missões transculturais na América Latina"
            courseDisplayName="Curso de Espanhol Missionário"
        />
    );
}
