import Welcome from './components/Welcome';
import Person from './components/Person';
export default function App() {
  return (
    <div>
      <Welcome />
      <hr/>
      <Person name="Jaya" age={30} />
    </div>
  );
}