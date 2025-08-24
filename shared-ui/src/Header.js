import React from 'react';

const headerStyles = {
  header: {
    backgroundColor: '#f8f9fa',
    padding: '15px 20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    margin: 0,
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#333',
  },
  nav: {
    display: 'flex',
    gap: '15px',
  },
  link: {
    color: '#007bff',
    textDecoration: 'none',
    fontWeight: '500',
    cursor: 'pointer',
  },
};

const Header = ({ 
  title, 
  links = [],
  onLinkClick,
  style = {},
  ...props 
}) => {
  return (
    <header style={{ ...headerStyles.header, ...style }} {...props}>
      <h1 style={headerStyles.title}>{title}</h1>
      {links.length > 0 && (
        <nav style={headerStyles.nav}>
          {links.map((link, index) => (
            <a 
              key={index} 
              style={headerStyles.link} 
              onClick={() => onLinkClick && onLinkClick(link)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;
