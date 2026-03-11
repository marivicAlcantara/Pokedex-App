function MainLayout({ children }) {
  return (
    <div className="app-container">
      <h1 className="title">Pokedex</h1>
      {children}
    </div>
    
  );
}

export default MainLayout;