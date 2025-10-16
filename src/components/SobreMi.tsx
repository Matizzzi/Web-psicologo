"use client";
import styled, { keyframes } from "styled-components";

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
  50% { transform: translateY(-3px); }
`;

const Section = styled.section`
  padding: 6rem 2rem;
  background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, #e2e8f0, transparent);
  }

  @media (max-width: 768px) {
    padding: 4rem 1.5rem;
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 3rem;
    text-align: center;
  }
`;

const TextContent = styled.div`
  animation: ${fadeInUp} 0.8s ease-out;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 1.5rem;
  line-height: 1.2;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 60px;
    height: 3px;
    background: linear-gradient(90deg, #4a6cf7, #8b5cf6);
    border-radius: 2px;

    @media (max-width: 968px) {
      left: 50%;
      transform: translateX(-50%);
    }
  }

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.3rem;
  color: #4a6cf7;
  font-weight: 600;
  margin-bottom: 1rem;
  animation: ${fadeInUp} 0.8s ease-out 0.1s both;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const Content = styled.p`
  font-size: 1.1rem;
  color: #475569;
  line-height: 1.7;
  margin-bottom: 2rem;
  animation: ${fadeInUp} 0.8s ease-out 0.2s both;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const HighlightsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const HighlightItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.2rem;
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid #f1f5f9;
  border-radius: 12px;
  transition: all 0.3s ease;
  animation: ${fadeInUp} 0.8s ease-out 0.3s both;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
    border-color: #e2e8f0;
  }

  @media (max-width: 968px) {
    justify-content: center;
    text-align: left;
  }
`;

const HighlightIcon = styled.div`
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #4a6cf7, #8b5cf6);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 1.2rem;
  animation: ${gentleFloat} 4s ease-in-out infinite;
`;

const HighlightText = styled.div`
  flex: 1;
`;

const HighlightTitle = styled.h4`
  font-size: 1rem;
  font-weight: 600;
  color: #0f172a;
  margin-bottom: 0.3rem;
`;

const HighlightDescription = styled.p`
  font-size: 0.9rem;
  color: #64748b;
  line-height: 1.5;
`;

const ImageContainer = styled.div`
  position: relative;
  animation: ${fadeInUp} 0.8s ease-out 0.4s both;

  &::before {
    content: '';
    position: absolute;
    top: -20px;
    left: -20px;
    right: 20px;
    bottom: 20px;
    background: linear-gradient(135deg, #4a6cf7, #8b5cf6);
    border-radius: 20px;
    z-index: 0;
    opacity: 0.1;
  }
`;

const ProfileImage = styled.div`
  position: relative;
  background: linear-gradient(135deg, #f1f5f9, #e2e8f0);
  border-radius: 20px;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);

  &::after {
    content: 'Foto profesional';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(255, 255, 255, 0.9);
    padding: 1rem;
    font-weight: 500;
    color: #475569;
  }
`;

const Credentials = styled.div`
  display: flex;
  gap: 2rem;
  margin-top: 2rem;
  animation: ${fadeInUp} 0.8s ease-out 0.5s both;
  flex-wrap: wrap;

  @media (max-width: 968px) {
    justify-content: center;
  }
`;

const CredentialItem = styled.div`
  text-align: center;
  animation: ${gentleFloat} 6s ease-in-out infinite;
  
  &:nth-child(2) {
    animation-delay: -2s;
  }
`;

const CredentialNumber = styled.div`
  font-size: 1.8rem;
  font-weight: 700;
  color: #4a6cf7;
  margin-bottom: 0.5rem;
`;

const CredentialLabel = styled.div`
  font-size: 0.9rem;
  color: #64748b;
  font-weight: 500;
`;

export default function SobreMi() {
  return (
    <Section id="sobre-mi">
      <Container>
        <TextContent>
          <Title>Sobre Mí</Title>
          <Subtitle>Psicólogo Especializado en Bienestar Emocional</Subtitle>
          <Content>
            Con más de 10 años de experiencia en psicología clínica, me dedico a acompañar 
            a las personas en su proceso de crecimiento personal y emocional. Mi enfoque 
            combina metodologías basadas en evidencia científica con un trato humano y 
            empático, creando un espacio seguro para tu desarrollo.
          </Content>
          
          <HighlightsGrid>
            <HighlightItem>
              <HighlightIcon>✓</HighlightIcon>
              <HighlightText>
                <HighlightTitle>Enfoque Científico</HighlightTitle>
                <HighlightDescription>Terapias con respaldo empírico</HighlightDescription>
              </HighlightText>
            </HighlightItem>
            
            <HighlightItem>
              <HighlightIcon>❤️</HighlightIcon>
              <HighlightText>
                <HighlightTitle>Atención Personalizada</HighlightTitle>
                <HighlightDescription>Planes individualizados</HighlightDescription>
              </HighlightText>
            </HighlightItem>
            
            <HighlightItem>
              <HighlightIcon>⚡</HighlightIcon>
              <HighlightText>
                <HighlightTitle>Resultados Tangibles</HighlightTitle>
                <HighlightDescription>Progreso medible y constante</HighlightDescription>
              </HighlightText>
            </HighlightItem>
            
            <HighlightItem>
              <HighlightIcon>🛡️</HighlightIcon>
              <HighlightText>
                <HighlightTitle>Confidencialidad</HighlightTitle>
                <HighlightDescription>Espacio seguro y privado</HighlightDescription>
              </HighlightText>
            </HighlightItem>
          </HighlightsGrid>

   
        </TextContent>

        <ImageContainer>
          <ProfileImage />
        </ImageContainer>
      </Container>
    </Section>
  );
}