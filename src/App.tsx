import ModalProvider from "./provider/modal-provider";
import SessionProvier from "./provider/session-provider";
import RootRoute from "./root-router";

export default function App() {

  return <SessionProvier>
          <ModalProvider>
            <RootRoute/>
          </ModalProvider>
        </SessionProvier>
}
