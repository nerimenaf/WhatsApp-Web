import { Download, Lock } from 'lucide-react';
import WhatsAppLogo from './WhatsAppLogo';

export default function WelcomeScreen() {
  return (
    <section className="welcome-screen">
      <div className="welcome-screen__content">
        <div className="welcome-screen__illustration" aria-hidden="true">
          <div className="welcome-screen__phone">
            <div className="welcome-screen__phone-notch" />
            <div className="welcome-screen__phone-screen">
              <WhatsAppLogo size={64} />
            </div>
          </div>
          <div className="welcome-screen__bubble welcome-screen__bubble--one">Hi 👋</div>
          <div className="welcome-screen__bubble welcome-screen__bubble--two">How are you?</div>
        </div>

        <h1>Download WhatsApp for Windows</h1>
        <p>
          Get the desktop app to keep the conversation going on your computer — with all your
          chats, photos and videos in one place.
        </p>
        <button type="button" className="download-button">
          <Download size={18} strokeWidth={2} />
          Download for Windows
        </button>
        <span className="welcome-screen__note">Also available for macOS</span>
      </div>

      <div className="welcome-screen__footer">
        <Lock size={13} strokeWidth={2} />
        <span>Messages are end-to-end encrypted</span>
      </div>
    </section>
  );
}
