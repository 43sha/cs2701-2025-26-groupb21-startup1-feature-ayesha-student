import React from 'react'

const MyPosts = () => {
	const posts = []

	return (
		<div className="my-posts-page">
			<h1>My Posts</h1>

			<button
				className="create-post-button"
				onClick={() => {
					// placeholder action — replace with navigation or form open
					console.log('Create Post clicked')
					alert('Create Post clicked')
				}}
			>
				Create Post
			</button>

			<div className="posts-list">
				{posts.length === 0 ? (
					<p>No posts yet.</p>
				) : (
					posts.map((p) => (
						<article key={p.id} className="post">
							<h2>{p.title}</h2>
							<p>{p.body}</p>
						</article>
					))
				)}
			</div>
		</div>
	)
}

export default MyPosts