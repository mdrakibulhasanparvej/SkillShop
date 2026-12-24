/** Minimal typing for the Google Identity Services script ("gsi/client"). */
interface GoogleCredentialResponse {
  credential?: string;
  select_by?: string;
}

interface GoogleIdentityServices {
  accounts: {
    id: {
      initialize: (config: {
        client_id: string;
        callback: (response: GoogleCredentialResponse) => void;
      }) => void;
      renderButton: (
        parent: HTMLElement,
        options: {
          theme?: string;
          size?: string;
          width?: number;
          text?: string;
          shape?: string;
        },
      ) => void;
    };
  };
}

interface Window {
  google?: GoogleIdentityServices;
}
