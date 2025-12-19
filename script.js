
  
        // Search functionality placeholder
        document.getElementById('searchBtn').addEventListener('click', function() {
            const searchValue = document.getElementById('searchInput').value;
            const category = document.getElementById('categorySelect').value;
            if(searchValue) {
                alert(`Searching for "${searchValue}" in category: ${category}`);
            }
        });

        // Enter key search
        document.getElementById('searchInput').addEventListener('keypress', function(e) {
            if(e.key === 'Enter') {
                document.getElementById('searchBtn').click();
            }
        });

        // Console log for testing
        console.log('Week 1: Header & Footer loaded successfully! 🚀');
   