import React, { useState, useContext, useEffect } from 'react';
import { SlotProvider } from './context/SlotContext';
import AuthProvider, { AuthContext } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ToastContainer from './components/ToastContainer';
import Home from './pages/Home';
import Login from './pages/Login';
import Locations from './pages/Locations';
import LocationDetail from './pages/LocationDetail';
import Profile from './pages/Profile';
import './index.css';

export const NavContext = React.createContext(null);

function AppRoutes() {
  const { user } = useContext(AuthContext);
  const [route, setRoute] = useState({ name: 'login' });

  // Redirect to home if user is logged in and currently on login page
  useEffect(() => {
    if (user && route.name === 'login') {
      setRoute({ name: 'home' });
    } else if (!user && route.name !== 'login') {
      setRoute({ name: 'login' });
    }
  }, [user, route.name]);

  return (
    <NavContext.Provider value={{ route, navigate: setRoute, currentLocation: route }}>
      {route.name === 'login' && <Login />}
      {route.name === 'home' && <Home />}
      {route.name === 'locations' && <Locations />}
      {route.name === 'location' && <LocationDetail locationId={route.locationId} />}
      {route.name === 'profile' && <Profile />}
    </NavContext.Provider>
  );
}

function App() {
  return (
    <AuthProvider>
      <SlotProvider>
        <ToastProvider>
          <AppRoutes />
          <ToastContainer />
        </ToastProvider>
      </SlotProvider>
    </AuthProvider>
  );
}

export default App;

