import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Burger, Drawer } from '@mantine/core';
import { useDisclosure, useMediaQuery } from '@mantine/hooks';
import { motion, AnimatePresence } from 'motion/react';
import { KeyRound, Home, Trophy, DoorOpen, Clock, Users } from 'lucide-react';
import classes from './Navbar.module.css';

const navLinks = [
  { label: 'Inicio', path: '/', icon: Home },
  { label: 'Rankings', path: '/rankings', icon: Trophy },
  { label: 'Escapes', path: '/escapes', icon: DoorOpen },
  { label: 'Pendientes', path: '/pendientes', icon: Clock },
  { label: 'Nosotros', path: '/nosotros', icon: Users },
];

export default function Navbar() {
  const [opened, { toggle, close }] = useDisclosure(false);
  const isMobile = useMediaQuery('(max-width: 768px)');

  const DesktopNav = () => (
    <div className={classes.desktopNav}>
      {navLinks.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          className={({ isActive }) => `${classes.link} ${isActive ? classes.active : ''}`}
        >
          <link.icon className={classes.icon} />
          {link.label}
        </NavLink>
      ))}
    </div>
  );

  return (
    <header className={classes.header}>
      <div className={classes.container}>
        <Link to="/" className={classes.logo}>
          <KeyRound className={classes.logoIcon} />
          <span>Pives del Escape</span>
        </Link>
        
        {isMobile ? (
          <>
            <Burger opened={opened} onClick={toggle} size="sm" color="var(--text-primary)" />
            <Drawer
              opened={opened}
              onClose={close}
              size="100%"
              padding="md"
              title="Menú"
              className={classes.drawer}
              zIndex={1000}
              transitionProps={{ transition: 'pop-top-right', duration: 250, timingFunction: 'ease' }}
            >
              <div className={classes.mobileNav}>
                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={({ isActive }) => `${classes.mobileLink} ${isActive ? classes.active : ''}`}
                    onClick={close}
                  >
                    <link.icon className={classes.icon} />
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </Drawer>
          </>
        ) : (
          <DesktopNav />
        )}
      </div>
    </header>
  );
}
