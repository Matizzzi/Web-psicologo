"use client";
import styled, { keyframes } from "styled-components";

import { useRouter } from "next/navigation";
// Animaciones sutiles
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const gentleFloat = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-5px); }
`;

const softGlow = keyframes`
  0%, 100% { box-shadow: 0 5px 20px rgba(74, 108, 247, 0.15); }
  50% { box-shadow: 0 8px 25px rgba(74, 108, 247, 0.2); }
`;

const subtleWave = keyframes`
  0%, 100% { transform: translateX(0) translateY(0); }
  50% { transform: translateX(-10px) translateY(-5px); }
`;

const HeroSection = styled.section`
  background: 
    linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #ffffff 100%),
    radial-gradient(circle at 20% 80%, rgba(74, 108, 247, 0.05) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.03) 0%, transparent 50%),
    radial-gradient(circle at 40% 40%, rgba(74, 108, 247, 0.04) 0%, transparent 50%);
  color: #1e293b;
  text-align: center;
  padding: 8rem 2rem;
  position: relative;
  overflow: hidden;
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  border-bottom: 1px solid #e2e8f0;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%234a6cf7' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E");
    animation: ${subtleWave} 20s ease-in-out infinite;
    pointer-events: none;
  }

  @media (max-width: 768px) {
    padding: 6rem 1.5rem;
    min-height: 70vh;
  }
`;

const ContentContainer = styled.div`
  position: relative;
  z-index: 2;
  max-width: 700px;
  margin: 0 auto;
  animation: ${fadeInUp} 1s ease-out;
`;

const Title = styled.h1`
  font-size: 3.2rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: #0f172a;
  animation: ${fadeInUp} 1s ease-out 0.1s both;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

  @media (max-width: 768px) {
    font-size: 2.4rem;
    margin-bottom: 1rem;
  }

  @media (max-width: 480px) {
    font-size: 2rem;
  }
`;

const Highlight = styled.span`
  background: linear-gradient(135deg, #4a6cf7 0%, #8b5cf6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  position: relative;
  padding: 0 0.2rem;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0.2rem;
    right: 0.2rem;
    height: 3px;
    background: linear-gradient(90deg, #4a6cf7, #8b5cf6);
    border-radius: 2px;
    opacity: 0.3;
  }
`;

const Subtitle = styled.p`
  font-size: 1.3rem;
  color: #475569;
  max-width: 600px;
  margin: 0 auto 3rem;
  line-height: 1.6;
  font-weight: 400;
  animation: ${fadeInUp} 1s ease-out 0.2s both;
  text-shadow: 0 1px 2px rgba(255, 255, 255, 0.8);

  @media (max-width: 768px) {
    font-size: 1.15rem;
    margin-bottom: 2.5rem;
  }
`;

const ButtonContainer = styled.div`
  animation: ${fadeInUp} 1s ease-out 0.3s both;
  display: flex;
  gap: 1.2rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 4rem;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }
`;

const PrimaryButton = styled.button`
  background: linear-gradient(135deg, #4a6cf7 0%, #8b5cf6 100%);
  color: white;
  border: none;
  padding: 1.2rem 2.5rem;
  border-radius: 14px;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  animation: ${softGlow} 4s ease-in-out infinite;
  box-shadow: 0 8px 25px rgba(74, 108, 247, 0.2);

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 35px rgba(74, 108, 247, 0.3);
  }

  &:active {
    transform: translateY(-1px);
  }

  @media (max-width: 768px) {
    padding: 1.1rem 2.2rem;
    font-size: 1.05rem;
  }
`;

const SecondaryButton = styled.button`
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  color: #4a6cf7;
  border: 2px solid rgba(74, 108, 247, 0.2);
  padding: 1.2rem 2.5rem;
  border-radius: 14px;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);

  &:hover {
    border-color: #4a6cf7;
    background: rgba(74, 108, 247, 0.05);
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(74, 108, 247, 0.15);
  }

  @media (max-width: 768px) {
    padding: 1.1rem 2.2rem;
    font-size: 1.05rem;
  }
`;

const StatsContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 4rem;
  padding: 2.5rem;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  animation: ${fadeInUp} 1s ease-out 0.4s both;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 2.5rem;
    padding: 2rem;
  }

  @media (max-width: 480px) {
    gap: 2rem;
    padding: 1.5rem;
  }
`;

const StatItem = styled.div`
  text-align: center;
  animation: ${gentleFloat} 6s ease-in-out infinite;
  
  &:nth-child(2) {
    animation-delay: -2s;
  }
  
  &:nth-child(3) {
    animation-delay: -4s;
  }
`;

const StatNumber = styled.div`
  font-size: 2.2rem;
  font-weight: 700;
  color: #4a6cf7;
  margin-bottom: 0.5rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

  @media (max-width: 768px) {
    font-size: 1.8rem;
  }
`;

const StatLabel = styled.div`
  font-size: 0.95rem;
  color: #64748b;
  font-weight: 500;
`;

const ProfessionalBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, rgba(74, 108, 247, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%);
  color: #4a6cf7;
  padding: 0.7rem 1.5rem;
  border-radius: 25px;
  font-size: 0.95rem;
  font-weight: 600;
  margin-bottom: 2.5rem;
  animation: ${fadeInUp} 1s ease-out both;
  border: 1px solid rgba(74, 108, 247, 0.15);
  backdrop-filter: blur(10px);

  &::before {
    content: '✓';
    font-weight: bold;
    font-size: 1.1rem;
  }
`;
export default function Hero() {
  const router = useRouter();

  return (
    <HeroSection>
      <ContentContainer>
        <ProfessionalBadge>
          Psicólogos certificados • Enfoque científico
        </ProfessionalBadge>
        
        <Title>
          Cuidamos de tu <Highlight>bienestar emocional</Highlight>
        </Title>
        
        <Subtitle>
          Terapia psicológica profesional con evidencia científica. 
          Te acompañamos en tu proceso de crecimiento personal con 
          metodologías validadas y un enfoque humano.
        </Subtitle>
        
        <ButtonContainer>
          <PrimaryButton onClick={() => router.push("/agendar-cita")}>
            Agendar consulta inicial
          </PrimaryButton>
          <SecondaryButton onClick={() => router.push("/metodo")}>
            Conocer nuestro método
          </SecondaryButton>
        </ButtonContainer>
      </ContentContainer>
    </HeroSection>
  );
}