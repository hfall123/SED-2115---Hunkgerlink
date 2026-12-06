// Create a new post
async function createPost() {
  let rolename = document.getElementById("name").value;
  let skill = document.getElementById("skill").value;
  let time = document.getElementById("time").value;
  let desc = document.getElementById("desc").value;
  let exp = document.getElementById("exp").value;

  let response = await fetch('/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: rolename,
      skill: skill,
      time:time,
      description: desc,
      experiance:exp,
    }),
  });

  const newPost = await response.json();
  //this redirects the user back to the recruiter after the create new position button is clicked
  window.location.href = "home2.html";
  console.log("Server response:", newPost);
  console.log('Created:', newPost);
}

// Get all posts
async function getPosts() {
  const response = await fetch('/posts');
  const posts = await response.json();
  console.log('All posts:', posts);
}

// Get a single post by ID
async function getPostById() {
    let id = document.getElementById("getInput").value;
    console.log(id);

  const response = await fetch(`/posts/${id}`);
  const post = await response.json();
  console.log('Single post:', post);
}

// Update a post using PUT
async function updatePost() {
    let id = document.getElementById("putInput").value;
    console.log(id);

  const response = await fetch(`/posts/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title: 'Updated Title',
      content: 'Updated content here.',
    }),
  });

  const updatedPost = await response.json();
  console.log('Updated:', updatedPost);
}

// Delete a post by ID
async function deletePost() {
    let id = document.getElementById("delInput").value;
    console.log(id);
    
  const response = await fetch(`/posts/${id}`, {
    method: 'DELETE',
  });

  if (response.ok) {
    console.log(`Post ${id} deleted successfully`);
  }
}
