// Google OAuth utility functions
// In a real app, you would use the Google Identity Services library

declare global {
  interface Window {
    google?: any;
    gapi?: any;
  }
}

export interface GoogleUser {
  id: string;
  email: string;
  name: string;
  picture: string;
  given_name: string;
  family_name: string;
}

// Mock Google OAuth for demo purposes
export const initializeGoogleAuth = (): Promise<void> => {
  return new Promise((resolve) => {
    // Simulate Google Auth SDK loading
    setTimeout(() => {
      // Mock Google Auth object
      window.google = {
        accounts: {
          id: {
            initialize: () => {},
            prompt: () => {},
            renderButton: (element: HTMLElement, config: any) => {
              // Create a mock Google sign-in button
              element.innerHTML = `
                <button id="google-signin-button" style="
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  width: 100%;
                  padding: 12px;
                  background: white;
                  border: 1px solid #dadce0;
                  border-radius: 6px;
                  color: #3c4043;
                  font-family: 'Google Sans', Roboto, Arial, sans-serif;
                  font-size: 14px;
                  font-weight: 500;
                  cursor: pointer;
                  transition: all 0.2s;
                " onmouseover="this.style.boxShadow='0 1px 3px rgba(0,0,0,0.1)'" onmouseout="this.style.boxShadow='none'">
                  <svg width="18" height="18" viewBox="0 0 24 24" style="margin-right: 12px;">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Continuar com Google
                </button>
              `;
              
              const button = element.querySelector('#google-signin-button') as HTMLElement;
              button.onclick = () => {
                if (config.callback) {
                  // Simulate successful Google sign-in
                  const mockCredentialResponse = {
                    credential: 'mock_jwt_token',
                    select_by: 'btn'
                  };
                  config.callback(mockCredentialResponse);
                }
              };
            }
          }
        }
      };
      resolve();
    }, 1000);
  });
};

// Mock JWT decode function
export const decodeGoogleCredential = (credential: string): GoogleUser => {
  // In a real app, you would decode the JWT properly
  // This is just a mock for demo purposes
  const mockUsers = [
    {
      id: 'google_user_1',
      email: 'usuario@gmail.com',
      name: 'Usuário Demo',
      picture: 'https://lh3.googleusercontent.com/a/default-user=s96-c',
      given_name: 'Usuário',
      family_name: 'Demo'
    },
    {
      id: 'google_user_2', 
      email: 'teste@gmail.com',
      name: 'Teste Google',
      picture: 'https://lh3.googleusercontent.com/a/default-user=s96-c',
      given_name: 'Teste',
      family_name: 'Google'
    }
  ];

  return mockUsers[Math.floor(Math.random() * mockUsers.length)];
};

// Load Google Identity Services script
export const loadGoogleScript = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (window.google) {
      resolve();
      return;
    }

    // For demo purposes, we'll just initialize our mock
    initializeGoogleAuth().then(resolve).catch(reject);

    // In a real app, you would load the actual Google script:
    /*
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Google script'));
    document.head.appendChild(script);
    */
  });
};

// Real implementation would look like this:
/*
export const initializeGoogleAuth = (clientId: string): Promise<void> => {
  return new Promise((resolve) => {
    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: handleCredentialResponse
    });
    resolve();
  });
};

export const signInWithGoogle = (): void => {
  window.google.accounts.id.prompt();
};

const handleCredentialResponse = (response: any) => {
  // Handle the credential response
  console.log("Encoded JWT ID token: " + response.credential);
};
*/
