import Link from 'next/link';

export default function RecipeDetail() {
  return (
    <main style={{ padding: '20px', maxWidth: '900px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      
      {/* Page Title */}
      <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' }}>(Detail Page)</h1>

      {/* Main Recipe Image */}
      <div style={{ width: '100%', borderRadius: '12px', overflow: 'hidden', marginBottom: '30px' }}>
        <img 
          src="/img2.png" // Aapki image_7a98bc.jpg wali image jo img2.png hai
          alt="Vegetarian Stir-Fry" 
          style={{ width: '100%', height: 'auto', display: 'block' }} 
        />
      </div>

      {/* Title and Go Back Button Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 'bold', margin: '0' }}>Vegetarian Stir-Fry</h2>
        
        <Link href="/">
          <button style={{
            backgroundColor: '#5cb85c',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '14px'
          }}>
            Go Back
          </button>
        </Link>
      </div>

      {/* Ingredients Section */}
      <section style={{ marginBottom: '30px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#555', marginBottom: '10px' }}>Ingredients</h3>
        <ul style={{ paddingLeft: '20px', lineHeight: '1.8', color: '#333' }}>
          <li>Tofu, cubed</li>
          <li>Broccoli florets</li>
          <li>Carrots, sliced</li>
          <li>Bell peppers, sliced</li>
          <li>Soy sauce</li>
          <li>Ginger, minced</li>
          <li>Garlic, minced</li>
          <li>Sesame oil</li>
          <li>Cooked rice for serving</li>
        </ul>
      </section>

      {/* Instructions Section */}
      <section>
        <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#555', marginBottom: '10px' }}>Instructions</h3>
        <ul style={{ paddingLeft: '20px', lineHeight: '1.8', color: '#333' }}>
          <li>In a wok, heat sesame oil over medium-high heat.</li>
          <li>Add minced ginger and garlic, sauté until fragrant.</li>
          <li>Add cubed tofu and stir-fry until golden brown.</li>
          <li>Add broccoli, carrots, and bell peppers. Cook until vegetables are tender-crisp.</li>
          <li>Pour soy sauce over the stir-fry and toss to combine.</li>
          <li>Serve over cooked rice.</li>
        </ul>
      </section>

    </main>
  );
}