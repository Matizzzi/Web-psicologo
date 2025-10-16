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

const Section = styled.section`
  padding: 6rem 2rem;
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  position: relative;
  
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
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 4rem;
  animation: ${fadeInUp} 0.8s ease-out;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 1rem;
  position: relative;
  display: inline-block;

  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 3px;
    background: linear-gradient(90deg, #4a6cf7, #8b5cf6);
    border-radius: 2px;
  }

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: #64748b;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2.5rem;
  margin: 0 auto;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const Card = styled.div`
  background: rgba(255, 255, 255, 0.9);
  padding: 3rem 2rem;
  border-radius: 16px;
  border: 1px solid #f1f5f9;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  animation: ${fadeInUp} 0.8s ease-out;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.1);
    border-color: #e2e8f0;
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, #4a6cf7, #8b5cf6);
  }

  &:nth-child(1) {
    animation-delay: 0.1s;
  }
  &:nth-child(2) {
    animation-delay: 0.2s;
  }
  &:nth-child(3) {
    animation-delay: 0.3s;
  }
`;

const CardIcon = styled.div`
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #4a6cf7, #8b5cf6);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  color: white;
  font-weight: bold;
  font-size: 1.2rem;
`;

const CardTitle = styled.h3`
  font-size: 1.4rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 1rem;
  text-align: center;
`;

const CardText = styled.p`
  color: #64748b;
  font-size: 1rem;
  line-height: 1.7;
  text-align: center;
  margin-bottom: 1.5rem;
`;

const CardFeatures = styled.ul`
  list-style: none;
  padding: 0;
  margin: 1.5rem 0 0;
  text-align: left;
`;

const CardFeature = styled.li`
  color: #475569;
  font-size: 0.95rem;
  padding: 0.6rem 0;
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  line-height: 1.5;

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    background: #4a6cf7;
    border-radius: 50%;
    margin-top: 0.5rem;
    flex-shrink: 0;
  }
`;

export default function Servicios() {
  const services = [
    {
      title: "Terapia Individual",
      description: "Proceso terapéutico personalizado para el desarrollo personal y manejo emocional.",
      features: [
        "Enfoque cognitivo-conductual integrado",
        "Desarrollo de herramientas emocionales",
        "Acompañamiento en procesos personales",
        "Espacio confidencial y seguro",
        "Seguimiento continuo del progreso"
      ]
    },
    {
      title: "Terapia de Pareja",
      description: "Intervención especializada para fortalecer la relación y mejorar la comunicación.",
      features: [
        "Mejora de la comunicación emocional",
        "Resolución de conflictos constructiva",
        "Fortalecimiento del vínculo afectivo",
        "Herramientas para la convivencia",
        "Acompañamiento en crisis relacionales"
      ]
    },
    {
      title: "Orientación Psicológica",
      description: "Asesoramiento profesional para la toma de decisiones y manejo de situaciones específicas.",
      features: [
        "Enfoque centrado en soluciones",
        "Toma de decisiones informada",
        "Manejo de situaciones críticas",
        "Desarrollo de habilidades específicas",
        "Intervención breve y focalizada"
      ]
    }
  ];

  return (
    <Section id="servicios">
      <Container>
        <Header>
          <Title>Servicios Profesionales</Title>
          <Subtitle>
            Enfoques terapéuticos especializados basados en evidencia científica, 
            adaptados a las necesidades específicas de cada persona.
          </Subtitle>
        </Header>
        
        <ServicesGrid>
          {services.map((service, index) => (
            <Card key={index}>
              <CardTitle>{service.title}</CardTitle>
              <CardText>{service.description}</CardText>
              
              <CardFeatures>
                {service.features.map((feature, featureIndex) => (
                  <CardFeature key={featureIndex}>{feature}</CardFeature>
                ))}
              </CardFeatures>
            </Card>
          ))}
        </ServicesGrid>
      </Container>
    </Section>
  );
}