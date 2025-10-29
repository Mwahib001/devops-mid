// Load history when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadHistory();
});

async function loadHistory() {
    try {
        const response = await fetch('/api/calculations');
        const calculations = await response.json();

        const historyList = document.getElementById('historyList');
        
        if (calculations.length === 0) {
            historyList.innerHTML = '<div class="empty-message">No calculations yet. Go to the calculator to perform some operations!</div>';
            return;
        }

        historyList.innerHTML = calculations.map(calc => `
            <div class="history-item">
                <div class="history-info">
                    <div class="history-operation">${calc.operation}</div>
                    <div class="history-result">Result: ${calc.result}</div>
                    <div class="history-timestamp">${formatDate(calc.timestamp)}</div>
                </div>
                <div class="history-actions">
                    <button class="btn btn-primary btn-small" onclick="openEditModal(${calc.id}, '${calc.operation}', ${calc.result})">
                        Edit
                    </button>
                    <button class="btn btn-danger btn-small" onclick="deleteCalculation(${calc.id})">
                        Delete
                    </button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading history:', error);
        document.getElementById('historyList').innerHTML = '<div class="empty-message">Error loading history. Please try again.</div>';
    }
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

async function deleteCalculation(id) {
    if (!confirm('Are you sure you want to delete this calculation?')) {
        return;
    }

    try {
        const response = await fetch(`/api/calculations/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            loadHistory();
        } else {
            alert('Error deleting calculation');
        }
    } catch (error) {
        console.error('Error deleting calculation:', error);
        alert('Error deleting calculation');
    }
}

async function clearAllHistory() {
    if (!confirm('Are you sure you want to clear all history? This action cannot be undone.')) {
        return;
    }

    try {
        const response = await fetch('/api/calculations', {
            method: 'DELETE'
        });

        if (response.ok) {
            loadHistory();
        } else {
            alert('Error clearing history');
        }
    } catch (error) {
        console.error('Error clearing history:', error);
        alert('Error clearing history');
    }
}

function openEditModal(id, operation, result) {
    document.getElementById('editId').value = id;
    document.getElementById('editOperation').value = operation;
    document.getElementById('editResult').value = result;
    document.getElementById('editModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('editModal').style.display = 'none';
}

async function updateCalculation(event) {
    event.preventDefault();

    const id = document.getElementById('editId').value;
    const operation = document.getElementById('editOperation').value;
    const result = document.getElementById('editResult').value;

    try {
        const response = await fetch(`/api/calculations/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                operation: operation,
                result: parseFloat(result)
            })
        });

        if (response.ok) {
            closeModal();
            loadHistory();
        } else {
            alert('Error updating calculation');
        }
    } catch (error) {
        console.error('Error updating calculation:', error);
        alert('Error updating calculation');
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('editModal');
    if (event.target === modal) {
        closeModal();
    }
}
