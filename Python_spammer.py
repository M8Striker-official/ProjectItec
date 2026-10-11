# Run this script to generate all chapter links from Chapter 1 to Chapter 119
base_url = "https://skydemonorder.com/projects/the-gloomy-maid-in-the-teen-romance-simulation-game-is-actually-a-guy/"
links = []

for i in range(1, 93):  # 1 to 119 inclusive
    chapter_url = f"{base_url}{i}/"
    links.append(chapter_url)

# Display the generated links
for link in links:
    print(link)

# Optional: Generate HTML anchor tags like the one you provided
print("\n--- HTML ANCHOR TAGS ---")
for i in range(1, 93):
    html_tag = f'<a href="{base_url}{i}-chapter-{i}/">Chapter {i}</a>'
    print(html_tag)