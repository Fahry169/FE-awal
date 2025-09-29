const notesData = [
    {
      id: 'notes-jT-jjsyz61J8XKiI',
      title: 'Welcome to Notes, Dimas!',
      body: 'Welcome to Notes! This is your first note. You can archive it, delete it, or create new ones.',
      createdAt: '2022-07-28T10:03:12.594Z',
      archived: false,
    },
    {
      id: 'notes-aB-cdefg12345',
      title: 'Meeting Agenda',
      body: 'Discuss project updates and assign tasks for the upcoming week.',
      createdAt: '2022-08-05T15:30:00.000Z',
      archived: false,
    },
    {
      id: 'notes-XyZ-789012345',
      title: 'Shopping List',
      body: 'Milk, eggs, bread, fruits, and vegetables.',
      createdAt: '2022-08-10T08:45:23.120Z',
      archived: false,
    },
    {
      id: 'notes-1a-2b3c4d5e6f',
      title: 'Personal Goals',
      body: 'Read two books per month, exercise three times a week, learn a new language.',
      createdAt: '2022-08-15T18:12:55.789Z',
      archived: false,
    },
    {
      id: 'notes-LMN-456789',
      title: 'Recipe: Spaghetti Bolognese',
      body: 'Ingredients: ground beef, tomatoes, onions, garlic, pasta. Steps:...',
      createdAt: '2022-08-20T12:30:40.200Z',
      archived: false,
    },
    {
      id: 'notes-QwErTyUiOp',
      title: 'Workout Routine',
      body: 'Monday: Cardio, Tuesday: Upper body, Wednesday: Rest, Thursday: Lower body, Friday: Cardio.',
      createdAt: '2022-08-25T09:15:17.890Z',
      archived: false,
    },
    {
      id: 'notes-abcdef-987654',
      title: 'Book Recommendations',
      body: "1. 'The Alchemist' by Paulo Coelho\n2. '1984' by George Orwell\n3. 'To Kill a Mockingbird' by Harper Lee",
      createdAt: '2022-09-01T14:20:05.321Z',
      archived: false,
    },
    {
      id: 'notes-zyxwv-54321',
      title: 'Daily Reflections',
      body: 'Write down three positive things that happened today and one thing to improve tomorrow.',
      createdAt: '2022-09-07T20:40:30.150Z',
      archived: false,
    },
    {
      id: 'notes-poiuyt-987654',
      title: 'Travel Bucket List',
      body: '1. Paris, France\n2. Kyoto, Japan\n3. Santorini, Greece\n4. New York City, USA',
      createdAt: '2022-09-15T11:55:44.678Z',
      archived: false,
    },
    {
      id: 'notes-asdfgh-123456',
      title: 'Coding Projects',
      body: '1. Build a personal website\n2. Create a mobile app\n3. Contribute to an open-source project',
      createdAt: '2022-09-20T17:10:12.987Z',
      archived: false,
    },
    {
      id: 'notes-5678-abcd-efgh',
      title: 'Project Deadline',
      body: 'Complete project tasks by the deadline on October 1st.',
      createdAt: '2022-09-28T14:00:00.000Z',
      archived: false,
    },
    {
      id: 'notes-9876-wxyz-1234',
      title: 'Health Checkup',
      body: 'Schedule a routine health checkup with the doctor.',
      createdAt: '2022-10-05T09:30:45.600Z',
      archived: false,
    },
    {
      id: 'notes-qwerty-8765-4321',
      title: 'Financial Goals',
      body: '1. Create a monthly budget\n2. Save 20% of income\n3. Invest in a retirement fund.',
      createdAt: '2022-10-12T12:15:30.890Z',
      archived: false,
    },
    {
      id: 'notes-98765-54321-12345',
      title: 'Holiday Plans',
      body: 'Research and plan for the upcoming holiday destination.',
      createdAt: '2022-10-20T16:45:00.000Z',
      archived: false,
    },
    {
      id: 'notes-1234-abcd-5678',
      title: 'Language Learning',
      body: 'Practice Spanish vocabulary for 30 minutes every day.',
      createdAt: '2022-10-28T08:00:20.120Z',
      archived: false,
    },
  ];
  
  const STORAGE_KEY = 'notes_app_data';
  
  function formatDate(dateString) {
      const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
      return new Date(dateString).toLocaleDateString('id-ID', options);
  }

  function generateId() {
      return `notes-${Math.random().toString(36).substring(2, 6)}-${Math.random().toString(36).substring(2, 10)}`;
  }
  
  function getNotes() {
      const storedNotes = localStorage.getItem(STORAGE_KEY);
      return storedNotes ? JSON.parse(storedNotes) : notesData;
  }

  function saveNotes(notes) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }
  
  function renderNotes() {
      const notesGrid = document.getElementById('notes-grid');
      const notes = getNotes();
      
      notesGrid.innerHTML = '';
      
      if (notes.length === 0) {
          notesGrid.innerHTML = '<p class="empty-notes">Tidak ada catatan tersedia. Silakan tambahkan catatan baru.</p>';
          return;
      }
      
      notes.forEach(note => {
          const noteElement = document.createElement('note-card');
          noteElement.setAttribute('note-id', note.id);
          noteElement.setAttribute('title', note.title);
          noteElement.setAttribute('body', note.body);
          noteElement.setAttribute('created-at', note.createdAt);
          noteElement.setAttribute('archived', note.archived.toString());
          
          notesGrid.appendChild(noteElement);
      });
  }

  function addNote(title, body) {
      const notes = getNotes();
      const newNote = {
          id: generateId(),
          title,
          body,
          createdAt: new Date().toISOString(),
          archived: false,
      };
      
      notes.push(newNote);
      saveNotes(notes);
      renderNotes();
  }

  function deleteNote(id) {
      const notes = getNotes();
      const filteredNotes = notes.filter(note => note.id !== id);
      
      saveNotes(filteredNotes);
      renderNotes();
  }

  function toggleArchiveNote(id) {
      const notes = getNotes();
      const updatedNotes = notes.map(note => {
          if (note.id === id) {
              return { ...note, archived: !note.archived };
          }
          return note;
      });
      
      saveNotes(updatedNotes);
      renderNotes();
  }
  
  class AppHeader extends HTMLElement {
      constructor() {
          super();
          this.attachShadow({ mode: 'open' });
      }
      
      connectedCallback() {
          const title = this.getAttribute('title') || 'Aplikasi Catatan';
          
          this.shadowRoot.innerHTML = `
              <style>
                  :host {
                      display: block;
                      background-color: #1a73e8;
                      color: white;
                      padding: 16px 20px;
                      text-align: center;
                      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
                  }
                  
                  h1 {
                      margin: 0;
                      font-size: 24px;
                  }
              </style>
              <h1>${title}</h1>
          `;
      }
      
      static get observedAttributes() {
          return ['title'];
      }
      
      attributeChangedCallback(name, oldValue, newValue) {
          if (name === 'title' && this.shadowRoot) {
              const titleElement = this.shadowRoot.querySelector('h1');
              if (titleElement) {
                  titleElement.textContent = newValue;
              }
          }
      }
  }

  class NoteForm extends HTMLElement {
      constructor() {
          super();
          this.attachShadow({ mode: 'open' });
      }
      
      connectedCallback() {
          this.render();
          this.setupEventListeners();
      }
      
      render() {
          this.shadowRoot.innerHTML = `
              <style>
                  :host {
                      display: block;
                  }
                  
                  .form-container {
                      background-color: white;
                      border-radius: 8px;
                  }
                  
                  h2 {
                      margin-top: 0;
                      margin-bottom: 16px;
                  }
                  
                  .form-group {
                      margin-bottom: 15px;
                  }
                  
                  label {
                      display: block;
                      margin-bottom: 5px;
                      font-weight: 500;
                  }
                  
                  input, textarea {
                      width: 100%;
                      padding: 10px;
                      border: 1px solid #dadce0;
                      border-radius: 4px;
                      font-size: 16px;
                      font-family: inherit;
                  }
                  
                  input:focus, textarea:focus {
                      outline: none;
                      border-color: #1a73e8;
                  }
                  
                  input.invalid, textarea.invalid {
                      border-color: #d93025;
                  }
                  
                  .error-message {
                      color: #d93025;
                      font-size: 14px;
                      margin-top: 5px;
                      display: none;
                  }
                  
                  .error-message.visible {
                      display: block;
                  }
                  
                  textarea {
                      min-height: 120px;
                      resize: vertical;
                  }
                  
                  button {
                      background-color: #1a73e8;
                      color: white;
                      border: none;
                      padding: 10px 20px;
                      border-radius: 4px;
                      cursor: pointer;
                      font-size: 16px;
                  }
                  
                  button:hover {
                      background-color: #0d62d0;
                  }
                  
                  button:disabled {
                      background-color: #a1a1a1;
                      cursor: not-allowed;
                  }
                  
                  .char-counter {
                      font-size: 12px;
                      color: #5f6368;
                      text-align: right;
                      margin-top: 4px;
                  }
              </style>
              
              <div class="form-container">
                  <h2>Tambah Catatan Baru</h2>
                  <form id="note-form">
                      <div class="form-group">
                          <label for="title">Judul</label>
                          <input type="text" id="title" class="form-control" required maxlength="50" placeholder="Masukkan judul catatan...">
                          <div class="error-message" id="title-error">Judul harus diisi dan minimal 3 karakter</div>
                          <div class="char-counter"><span id="title-counter">0</span>/50</div>
                      </div>
                      
                      <div class="form-group">
                          <label for="body">Isi Catatan</label>
                          <textarea id="body" class="form-control" required placeholder="Tulis catatan Anda di sini..."></textarea>
                          <div class="error-message" id="body-error">Isi catatan harus diisi dan minimal 5 karakter</div>
                      </div>
                      
                      <button type="submit" id="submit-btn" disabled>Simpan Catatan</button>
                  </form>
              </div>
          `;
      }
      
      setupEventListeners() {
          const form = this.shadowRoot.getElementById('note-form');
          const titleInput = this.shadowRoot.getElementById('title');
          const bodyInput = this.shadowRoot.getElementById('body');
          const submitBtn = this.shadowRoot.getElementById('submit-btn');
          const titleError = this.shadowRoot.getElementById('title-error');
          const bodyError = this.shadowRoot.getElementById('body-error');
          const titleCounter = this.shadowRoot.getElementById('title-counter');

          titleInput.addEventListener('input', () => {
              const value = titleInput.value.trim();
              titleCounter.textContent = value.length;
              
              if (value.length < 3) {
                  titleInput.classList.add('invalid');
                  titleError.classList.add('visible');
              } else {
                  titleInput.classList.remove('invalid');
                  titleError.classList.remove('visible');
              }
              
              this.validateForm();
          });

          bodyInput.addEventListener('input', () => {
              const value = bodyInput.value.trim();
              
              if (value.length < 5) {
                  bodyInput.classList.add('invalid');
                  bodyError.classList.add('visible');
              } else {
                  bodyInput.classList.remove('invalid');
                  bodyError.classList.remove('visible');
              }
              
              this.validateForm();
          });

          form.addEventListener('submit', (e) => {
              e.preventDefault();
              
              const title = titleInput.value.trim();
              const body = bodyInput.value.trim();
              
              if (this.validateForm()) {
                  addNote(title, body);
                  form.reset();
                  titleCounter.textContent = '0';
                  submitBtn.disabled = true;
              }
          });
      }
      
      validateForm() {
          const titleInput = this.shadowRoot.getElementById('title');
          const bodyInput = this.shadowRoot.getElementById('body');
          const submitBtn = this.shadowRoot.getElementById('submit-btn');
          
          const isTitleValid = titleInput.value.trim().length >= 3;
          const isBodyValid = bodyInput.value.trim().length >= 5;
          
          submitBtn.disabled = !(isTitleValid && isBodyValid);
          
          return isTitleValid && isBodyValid;
      }
  }

  class NoteCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }
    
    connectedCallback() {
        this.render();
    }
    
    static get observedAttributes() {
        return ['title', 'body', 'created-at', 'archived'];
    }
    
    attributeChangedCallback() {
        if (this.shadowRoot) {
            this.render();
        }
    }
    
    render() {
        const id = this.getAttribute('note-id');
        const title = this.getAttribute('title') || 'Untitled';
        const body = this.getAttribute('body') || 'No content';
        const createdAt = this.getAttribute('created-at');
        const archived = this.getAttribute('archived') === 'true';
        
        const formattedDate = createdAt ? formatDate(createdAt) : 'Unknown date';
        
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                }
                
                .note-card {
                    background-color: white;
                    border-radius: 8px;
                    padding: 16px;
                    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24);
                    transition: transform 0.2s, box-shadow 0.2s;
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                }
                
                .note-card:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                }
                
                .note-header {
                    margin-bottom: 10px;
                    border-bottom: 1px solid #dadce0;
                    padding-bottom: 10px;
                }
                
                .note-title {
                    font-size: 18px;
                    font-weight: 600;
                    margin-bottom: 5px;
                    word-break: break-word;
                }
                
                .note-date {
                    font-size: 12px;
                    color: #5f6368;
                }
                
                .note-body {
                    flex-grow: 1;
                    overflow: hidden;
                    margin-bottom: 15px;
                    line-height: 1.5;
                    white-space: pre-line;
                    word-break: break-word;
                }
                
                .note-actions {
                    display: flex;
                    justify-content: flex-end;
                    margin-top: auto;
                }
                
                .note-button {
                    padding: 8px 16px;
                    font-size: 14px;
                    background-color: #d93025;
                    color: white;
                    border: none;
                    border-radius: 4px;
                    cursor: pointer;
                    transition: background-color 0.2s;
                }
                
                .note-button:hover {
                    background-color: #c62828;
                }
                
                .archived-badge {
                    display: ${archived ? 'inline-block' : 'none'};
                    background-color: #f1f3f4;
                    color: #5f6368;
                    padding: 2px 6px;
                    border-radius: 4px;
                    font-size: 12px;
                    margin-top: 5px;
                }
            </style>
            
            <div class="note-card">
                <div class="note-header">
                    <div class="note-title">${title}</div>
                    <div class="note-date">${formattedDate}</div>
                    <div class="archived-badge">Diarsipkan</div>
                </div>
                
                <div class="note-body">${body}</div>
                
                <div class="note-actions">
                    <button class="note-button delete" data-id="${id}">Hapus</button>
                </div>
            </div>
        `;
        
        this.addEventListeners();
    }
    
    addEventListeners() {
        const deleteButton = this.shadowRoot.querySelector('.delete');
        
        deleteButton.addEventListener('click', () => {
            const id = deleteButton.getAttribute('data-id');
            if (confirm('Apakah Anda yakin ingin menghapus catatan ini?')) {
                deleteNote(id);
            }
        });
    }
}

  class AppFooter extends HTMLElement {
      constructor() {
          super();
          this.attachShadow({ mode: 'open' });
      }
      
      connectedCallback() {
          const text = this.getAttribute('text') || '© Fahry Firdaus 2025';
          
          this.shadowRoot.innerHTML = `
              <style>
                  :host {
                      display: block;
                      background-color: #f1f3f4;
                      padding: 10px;
                      text-align: center;
                      color: #5f6368;
                  }
              </style>
              <footer>${text}</footer>
          `;
      }
      
      static get observedAttributes() {
          return ['text'];
      }
      
      attributeChangedCallback(name, oldValue, newValue) {
          if (name === 'text' && this.shadowRoot) {
              const footerElement = this.shadowRoot.querySelector('footer');
              if (footerElement) {
                  footerElement.textContent = newValue;
              }
          }
      }
  }
  
  // Mendaftarkan Web Components
  customElements.define('app-header', AppHeader);
  customElements.define('note-form', NoteForm);
  customElements.define('note-card', NoteCard);
  customElements.define('app-footer', AppFooter);
  
  // Inisialisasi aplikasi ketika DOM telah dimuat sepenuhnya
  document.addEventListener('DOMContentLoaded', () => {
      renderNotes();
  });