
import './App.css';
import MyButton from './components/buttonclick';
import Profile from './components/profil';
import Welcome from './components/welcome';
function App() {
  return (
    <div className='App'>
      <Welcome />
      <Profile />
        <MyButton />
    </div>
  );
}

export default App;
