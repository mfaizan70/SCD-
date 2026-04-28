import Link from 'next/link';

export default async function RecipeDetail({ params }) {
  const { id } = await params;
  const response = await fetch(`https://dummyjson.com/recipes/${id}`);
  const recipe = await response.json();

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial' }}>
      
      {/* Banner Image */}
      <div style={{ width: '100%', height: '400px', overflow: 'hidden', borderRadius: '15px' }}>
        <img 
          src={recipe.image} 
          alt={recipe.name} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
        <h1 style={{ fontSize: '2rem' }}>{recipe.name}</h1>
        <Link href="/">
          <button style={{ backgroundColor: '#4CAF50', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            Go Back
          </button>
        </Link>
      </div>

      <div style={{ marginTop: '30px' }}>
        <h3>Ingredients</h3>
        <ul>
          {recipe.ingredients.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div style={{ marginTop: '30px' }}>
        <h3>Instructions</h3>
        <ol>
          {recipe.instructions.map((step, index) => (
            <li key={index} style={{ marginBottom: '10px' }}>{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}