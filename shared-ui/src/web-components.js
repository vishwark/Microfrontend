import React from 'react';
import ReactDOM from 'react-dom';
import reactToWebComponent from 'react-to-webcomponent';
import Button from './Button';
import Header from './Header';

// Convert React Button component to Web Component
const ButtonWebComponent = reactToWebComponent(Button, React, ReactDOM);
customElements.define('ui-button', ButtonWebComponent);

// Convert React Header component to Web Component
const HeaderWebComponent = reactToWebComponent(Header, React, ReactDOM);
customElements.define('ui-header', HeaderWebComponent);

export { ButtonWebComponent, HeaderWebComponent };
