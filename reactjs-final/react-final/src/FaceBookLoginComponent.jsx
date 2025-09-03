import React, { useState } from 'react';
import FacebookLogin from 'react-facebook-login';

function FacebookLoginComponent() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');

  const handleSuccess = (response) => {
    console.log('Login Success:', response);
    setUserName(response.name);  // Facebook response includes user's name directly
    setIsLoggedIn(true);
  };

  const handleFailure = (response) => {
    console.error('Login Failed:', response);
    setIsLoggedIn(false);
  };

  return (
    <>
      {!isLoggedIn ? (
        <FacebookLogin
          appId="3417601418547567"
          autoLoad={false}
          fields="name,email,picture"
          callback={handleSuccess}
          onFailure={handleFailure}
        />
      ) : (
        <h2>Welcome {userName}</h2>
      )}
    </>
  );
}

export default FacebookLoginComponent;
