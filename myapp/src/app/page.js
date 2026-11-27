'use client';
export default function Home() {
  
  function ListItems() {

    const ints = [11, 2, 3];
    return (
      <>
        {
          ints.map(id => {
            return (
              <li>{id}</li>
            );
          })
        }
      </>
    );
  }
  
  return (
    <ul>
      <ListItems />
    </ul>
  );
}