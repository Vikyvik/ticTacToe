import './App.css';
import Block from './components/Block';

function App() {
  return (
    <div className="block">
      <div className="row">
        <Block />
        <Block />
        <Block />
      </div>
      <div className="row">
        <Block />
        <Block />
        <Block />
      </div>{' '}
      <div className="row">
        <Block />
        <Block />
        <Block />
      </div>
    </div>
  );
}

export default App;
