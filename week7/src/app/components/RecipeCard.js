import RecipeCard from '@/components/RecipeCard';

export default async function HomePage() {
  // API Fetching [cite: 3]
  const response = await fetch('https://dummyjson.com/recipes');
  const data = await response.json();
  const recipes = data.recipes;

  return (
    <main style={{ padding: '40px', backgroundColor: '#f4f4f4', minHeight: '100vh' }}>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', 
        gap: '25px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Loop through recipes */}
        {recipes.map((item) => (
          <RecipeCard key={item.id} recipe={item} />
        ))}
      </div>
    </main>
  );
}