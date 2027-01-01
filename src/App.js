import './App.scss';
import {Fixeds} from './components/ours';
import {Cookie, Footer, Header, Sponsored, Story, Sports} from './parts';

function App() {
    return (
        <>
            <span id="to-up"></span>
            <Header />
            <Sports />
            <Sponsored />
            <Story />
            <Footer />
            <Fixeds />
            <Cookie />
        </>
    );
}

export default App;
