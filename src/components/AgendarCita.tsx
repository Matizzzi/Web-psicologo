"use client";
import styled, { keyframes } from "styled-components";
import { useState, useEffect } from "react";

 
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const Section = styled.section`
  padding: 4rem 1rem;
  background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    padding: 2rem 0.5rem;
  }
`;

const Container = styled.div`
  max-width: 1000px;
  width: 100%;
  margin: 0 auto;
  animation: ${fadeIn} 0.8s ease-out;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  padding: 0 1rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 1rem;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: #64748b;
  line-height: 1.6;
  max-width: 600px;
  margin: 0 auto;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const CalendlyContainer = styled.div`
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.5);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  
  @media (max-width: 768px) {
    padding: 1rem;
    border-radius: 16px;
  }
`;

const CalendlyWidget = styled.div`
  height: 700px;
  border-radius: 12px;
  overflow: hidden;
  
  iframe {
    width: 100%;
    height: 100%;
    border: none;
    border-radius: 12px;
  }

  @media (max-width: 768px) {
    height: 600px;
  }
`;

const InfoCard = styled.div`
  background: linear-gradient(135deg, rgba(74, 108, 247, 0.05) 0%, rgba(139, 92, 246, 0.05) 100%);
  border: 1px solid rgba(74, 108, 247, 0.1);
  border-radius: 12px;
  padding: 1.5rem;
  margin-top: 2rem;
  text-align: center;
`;

const InfoTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  color: #4a6cf7;
  margin-bottom: 0.5rem;
`;

const InfoText = styled.p`
  color: #64748b;
  font-size: 0.9rem;
  line-height: 1.5;
  margin: 0;
`;

const BackButton = styled.button`
  background: transparent;
  color: #4a6cf7;
  border: 2px solid #e2e8f0;
  padding: 0.8rem 1.5rem;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 2rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    border-color: #4a6cf7;
    background: rgba(74, 108, 247, 0.04);
    transform: translateY(-2px);
  }
`;
export default function AgendarCita() {
  const calendlyUrl = "https://calendly.com/mati-santelicess/30min";
  const [host, setHost] = useState<string>("");

  useEffect(() => {
    // Cargar el script de Calendly
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.head.appendChild(script);

    // Guardar hostname del cliente
    setHost(window.location.hostname);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const handleGoBack = () => {
    window.history.back();
  };

  return (
    <Section>
      <Container>
        <BackButton onClick={handleGoBack}>← Volver al sitio</BackButton>

        <Header>
          <Title>Agenda tu Consulta Inicial</Title>
          <Subtitle>
            Reserva tu sesión de 30 minutos completamente gratuita. 
            Elige el horario que mejor se adapte a tu disponibilidad.
          </Subtitle>
        </Header>

        <CalendlyContainer>
          <CalendlyWidget>
            {host && (
              <iframe
                src={`${calendlyUrl}?embed_domain=${encodeURIComponent(host)}&embed_type=Inline`}
                width="100%"
                height="100%"
                title="Agendar cita en Calendly"
              />
            )}
          </CalendlyWidget>

          <InfoCard>
            <InfoTitle>Información importante</InfoTitle>
            <InfoText>
              ※ Sesión inicial de 30 minutos sin costo ※ 
              Recibirás un correo de confirmación con los detalles ※ 
              Puedes cancelar o reprogramar en cualquier momento
            </InfoText>
          </InfoCard>
        </CalendlyContainer>
      </Container>
    </Section>
  );
}