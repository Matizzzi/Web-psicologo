"use client";
import styled from "styled-components";

const FooterContainer = styled.footer`
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  color: #f8fafc;
  padding: 3rem 2rem 1.5rem;
  border-top: 1px solid #334155;

  @media (max-width: 768px) {
    padding: 2rem 1.5rem 1rem;
  }
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 3rem;
  margin-bottom: 2rem;

  @media (max-width: 968px) {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }
`;

const BrandSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;

  @media (max-width: 640px) {
    justify-content: center;
  }
`;

const LogoIcon = styled.div`
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #4a6cf7 0%, #8b5cf6 100%);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 1rem;
`;

const LogoText = styled.h3`
  font-size: 1.3rem;
  color: #f8fafc;
  font-weight: 700;
  margin: 0;
  
  span {
    background: linear-gradient(135deg, #4a6cf7 0%, #8b5cf6 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

const Description = styled.p`
  color: #cbd5e1;
  line-height: 1.6;
  font-size: 0.95rem;
  max-width: 400px;
`;

const LinksSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const SectionTitle = styled.h4`
  font-size: 1.1rem;
  font-weight: 600;
  color: #f8fafc;
  margin-bottom: 1rem;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 30px;
    height: 2px;
    background: linear-gradient(90deg, #4a6cf7, #8b5cf6);

    @media (max-width: 640px) {
      left: 50%;
      transform: translateX(-50%);
    }
  }
`;

const LinkList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const LinkItem = styled.li``;

const FooterLink = styled.a`
  color: #cbd5e1;
  text-decoration: none;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    color: #4a6cf7;
    transform: translateX(5px);
  }
`;

const ContactSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #cbd5e1;
  font-size: 0.95rem;

  @media (max-width: 640px) {
    justify-content: center;
  }
`;

const Divider = styled.div`
  height: 1px;
  background: linear-gradient(90deg, transparent, #334155, transparent);
  margin: 1rem 0;
`;

const BottomBar = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1.5rem;
  border-top: 1px solid #334155;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
`;

const Copyright = styled.p`
  color: #94a3b8;
  font-size: 0.9rem;
  margin: 0;
`;

const LegalLinks = styled.div`
  display: flex;
  gap: 1.5rem;

  @media (max-width: 640px) {
    gap: 1rem;
  }
`;

const LegalLink = styled.a`
  color: #94a3b8;
  font-size: 0.85rem;
  text-decoration: none;
  transition: color 0.3s ease;
  cursor: pointer;

  &:hover {
    color: #4a6cf7;
  }
`;

export default function Footer() {
  return (
    <FooterContainer>
      <FooterContent>
        <BrandSection>
          <Logo>
            <LogoIcon>P</LogoIcon>
            <LogoText>Psico<span>Logía</span></LogoText>
          </Logo>
          <Description>
            Servicios de psicología profesional con enfoque científico y humano. 
            Acompañamiento terapéutico especializado para tu bienestar emocional.
          </Description>
        </BrandSection>

        <LinksSection>
          <SectionTitle>Enlaces</SectionTitle>
          <LinkList>
            <LinkItem>
              <FooterLink href="#inicio">Inicio</FooterLink>
            </LinkItem>
            <LinkItem>
              <FooterLink href="#sobre-mi">Sobre Mí</FooterLink>
            </LinkItem>
            <LinkItem>
              <FooterLink href="#servicios">Servicios</FooterLink>
            </LinkItem>
            <LinkItem>
              <FooterLink href="#contacto">Contacto</FooterLink>
            </LinkItem>
          </LinkList>
        </LinksSection>

        <ContactSection>
          <SectionTitle>Contacto</SectionTitle>
          <ContactInfo>
            <ContactItem>
              📧 consultas@psicologia.com
            </ContactItem>
            <ContactItem>
              📞 +57 300 123 4567
            </ContactItem>
            <ContactItem>
              🕒 Lun-Vie: 8:00 AM - 6:00 PM
            </ContactItem>
          </ContactInfo>
        </ContactSection>
      </FooterContent>

      <Divider />

      <BottomBar>
        <Copyright>
          © {new Date().getFullYear()} Psicología Profesional — Todos los derechos reservados.
        </Copyright>
        <LegalLinks>
          <LegalLink>Política de Privacidad</LegalLink>
          <LegalLink>Términos de Servicio</LegalLink>
        </LegalLinks>
      </BottomBar>
    </FooterContainer>
  );
}