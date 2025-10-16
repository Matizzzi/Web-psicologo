"use client";
import styled, { keyframes } from "styled-components";
import { useState, useEffect } from 'react';

// Interfaces para las props
interface NavContentProps {
  $isOpen: boolean;
}

interface NavbarContainerProps {
  $isScrolled: boolean;
}

// Animaciones
const floatAnimation = keyframes`
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-5px) rotate(1deg); }
`;

const slideDown = keyframes`
  from { 
    opacity: 0;
    transform: translateY(-20px);
  }
  to { 
    opacity: 1;
    transform: translateY(0);
  }
`;

const pulseGlow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(102, 126, 234, 0.3); }
  50% { box-shadow: 0 0 30px rgba(102, 126, 234, 0.6); }
`;

const NavbarContainer = styled.nav<NavbarContainerProps>`
  background: ${props => props.$isScrolled 
    ? 'rgba(255, 255, 255, 0.95)' 
    : 'rgba(255, 255, 255, 0.98)'};
  backdrop-filter: blur(25px);
  padding: ${props => props.$isScrolled ? '1rem 4rem' : '1.5rem 4rem'};
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 1000;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  box-shadow: ${props => props.$isScrolled 
    ? '0 8px 32px rgba(0, 0, 0, 0.08)' 
    : 'none'};

  @media (max-width: 768px) {
    padding: ${props => props.$isScrolled ? '1rem 2rem' : '1.2rem 2rem'};
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateX(-2px);
  }
`;

const LogoIcon = styled.div`
  width: 42px;
  height: 42px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  color: white;
  font-weight: 700;
  animation: ${floatAnimation} 6s ease-in-out infinite;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: linear-gradient(
      45deg,
      transparent,
      rgba(255, 255, 255, 0.1),
      transparent
    );
    transform: rotate(45deg);
    transition: all 0.6s ease;
  }

  &:hover::before {
    transform: rotate(45deg) translate(50%, 50%);
  }
`;

const LogoText = styled.h1`
  font-size: 1.4rem;
  color: #1a202c;
  font-weight: 700;
  letter-spacing: -0.5px;
  margin: 0;
  
  span {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    position: relative;
    
    &::after {
      content: '';
      position: absolute;
      bottom: -2px;
      left: 0;
      width: 100%;
      height: 2px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      transform: scaleX(0);
      transform-origin: right;
      transition: transform 0.3s ease;
    }
  }

  &:hover span::after {
    transform: scaleX(1);
    transform-origin: left;
  }
`;

const NavContent = styled.div<NavContentProps>`
  display: flex;
  align-items: center;
  gap: 3rem;

  @media (max-width: 768px) {
    display: ${props => props.$isOpen ? 'flex' : 'none'};
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(25px);
    flex-direction: column;
    padding: 2.5rem;
    gap: 2rem;
    border-top: 1px solid rgba(0, 0, 0, 0.08);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.12);
    animation: ${slideDown} 0.3s ease-out;
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 2.5rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 2rem;
    width: 100%;
  }
`;

const NavLink = styled.a`
  color: #4a5568;
  font-weight: 500;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  padding: 0.5rem 0;
  
  &:hover {
    color: #1a202c;
    transform: translateY(-1px);
  }

  &::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    transition: width 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    border-radius: 2px;
  }

  &:hover::before {
    width: 100%;
  }

  @media (max-width: 768px) {
    font-size: 1.1rem;
    padding: 0.75rem 0;
    text-align: center;
    width: 100%;
  }
`;

const CTAButton = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 1rem 2.2rem;
  border-radius: 14px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  position: relative;
  overflow: hidden;
  animation: ${pulseGlow} 3s ease-in-out infinite;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, 
      transparent, 
      rgba(255, 255, 255, 0.3), 
      transparent
    );
    transition: left 0.7s ease;
  }

  &:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 12px 35px rgba(102, 126, 234, 0.5);
  }

  &:hover::before {
    left: 100%;
  }

  &:active {
    transform: translateY(-1px) scale(1.01);
  }

  @media (max-width: 768px) {
    width: 100%;
    justify-content: center;
    padding: 1.3rem 2rem;
    font-size: 1rem;
    border-radius: 12px;
  }
`;

const MobileMenuButton = styled.button<NavContentProps>`
  display: none;
  background: none;
  border: none;
  width: 40px;
  height: 40px;
  cursor: pointer;
  position: relative;
  border-radius: 8px;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(102, 126, 234, 0.1);
  }

  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  span {
    display: block;
    width: 24px;
    height: 2px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 2px;
    transition: all 0.3s ease;
    position: relative;

    &::before, &::after {
      content: '';
      position: absolute;
      width: 24px;
      height: 2px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 2px;
      transition: all 0.3s ease;
    }

    &::before {
      top: -8px;
      transform: ${props => props.$isOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none'};
    }

    &::after {
      top: 8px;
      transform: ${props => props.$isOpen ? 'rotate(-45deg) translate(7px, -6px)' : 'none'};
    }

    transform: ${props => props.$isOpen ? 'rotate(180deg)' : 'none'};
    background: ${props => props.$isOpen ? 'transparent' : 'inherit'};
  }
`;

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      setIsScrolled(scrollTop > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (section: string) => {
    setIsMenuOpen(false);
    // Aquí puedes agregar la lógica para scroll a la sección
    console.log(`Navegando a: ${section}`);
  };

  return (
    <NavbarContainer $isScrolled={isScrolled}>
      <Logo onClick={() => handleNavClick('inicio')}>
        <LogoIcon>P</LogoIcon>
        <LogoText>Psico<span>Logía</span></LogoText>
      </Logo>
      
      <MobileMenuButton 
        $isOpen={isMenuOpen} 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <span />
      </MobileMenuButton>

      <NavContent $isOpen={isMenuOpen}>
        <NavLinks>
          <NavLink onClick={() => handleNavClick('servicios')}>Servicios</NavLink>
          <NavLink onClick={() => handleNavClick('sobre-mi')}>Sobre Mí</NavLink>
          
        </NavLinks>
        <CTAButton onClick={() => handleNavClick('consulta')}>
          Agenda tu Consulta
        </CTAButton>
      </NavContent>
    </NavbarContainer>
  );
}