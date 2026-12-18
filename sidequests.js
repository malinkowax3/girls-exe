(() => {
    const menuButton = document.querySelector(
        'button[data-page="Sidequesty"]'
    );

    const content = document.querySelector("#subpage .panel-content");
    const notice = content.querySelector(".notice");

    const sidequests = document.createElement("section");

    sidequests.id = "girls-sidequests";
    sidequests.hidden = true;

    content.appendChild(sidequests);

    const style = document.createElement("style");

    style.textContent = `
        .sq-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
            gap: 12px;
        }

        .sq-tile {
            min-height: 120px;
            padding: 15px;
            background: linear-gradient(white, #ffe5f3);
            border: 1px solid #d78ab6;
            color: #a52169;
            font-family: inherit;
            font-weight: bold;
            cursor: pointer;
            overflow-wrap: anywhere;
        }

        .sq-tile:hover {
            background: #f9d5e9;
        }

        .sq-tile.completed {
            background: #f5e1ed;
        }

        .sq-new {
            border: 2px dashed #d78ab6;
            background: #fff8fc;
        }

        .sq-status {
            display: block;
            margin-top: 8px;
            font-size: 10px;
            font-weight: normal;
        }

        .sq-action {
            background: #fff0f8;
            color: #c52380;
            border: 1px solid #d78ab6;
            padding: 7px 12px;
            cursor: pointer;
            font: inherit;
            margin-right: 5px;
        }

        .sq-editor input,
        .sq-editor textarea {
            display: block;
            width: 100%;
            box-sizing: border-box;
            padding: 10px;
            background: #fff5fa;
            border: 1px solid #d78ab6;
            font: inherit;
            margin-bottom: 12px;
        }
    `;

    document.head.appendChild(style);

    let viewId = 0;

    function action(label, callback) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "sq-action";
        button.textContent = label;
        button.onclick = callback;

        return button;
    }

    async function showSidequests() {
        const request = ++viewId;

        sidequests.hidden = false;
        notice.hidden = true;
        sidequests.textContent = "Wczytywanie...";

        try {
            const { data: quests, error } = await window.girlsDb
                .from("sidequests")
                .select("*")
                .order("created_at");

            if (request !== viewId) return;
            if (error) throw error;

            sidequests.replaceChildren();

            const grid = document.createElement("div");
            grid.className = "sq-grid";

            const add = document.createElement("button");
            add.className = "sq-tile sq-new";
            add.textContent = "+ Nowy sidequest";
            add.onclick = () => showEditor();

            grid.appendChild(add);

            quests.forEach(quest => {
                const tile = document.createElement("button");
                tile.className = "sq-tile";
                tile.textContent = quest.title;

                const status = document.createElement("span");
                status.className = "sq-status";

                if (quest.completed_on) {
                    tile.classList.add("completed");
                    status.textContent = "✓ Zrobione";
                } else {
                    status.textContent = "Niezrobione";
                }

                tile.appendChild(status);

                tile.onclick = () => showQuest(quest.id);

                grid.appendChild(tile);
            });

            sidequests.appendChild(grid);

        } catch (error) {
            if (request === viewId) {
                sidequests.textContent = "Błąd: " + error.message;
            }
        }
    }

    function showEditor(quest = null) {
        const request = ++viewId;

        sidequests.replaceChildren();

        const form = document.createElement("form");
        form.className = "sq-editor";

        form.innerHTML = `
            <input name="title"
                   placeholder="Nazwa questa"
                   maxlength="150"
                   required>

            <textarea name="description"
                      placeholder="Opis questa..."
                      rows="7"
                      maxlength="5000"></textarea>

            <button type="submit" class="sq-action">
                Zapisz ♡
            </button>
        `;

        const title = form.querySelector('[name="title"]');
        const description = form.querySelector('[name="description"]');
        const save = form.querySelector("button");

        title.value = quest?.title || "";
        description.value = quest?.description || "";

        const cancel = action("Anuluj", () => {
            if (quest) {
                showQuest(quest.id);
            } else {
                showSidequests();
            }
        });

        form.appendChild(cancel);
        sidequests.appendChild(form);

        form.onsubmit = async event => {
            event.preventDefault();

            if (!title.value.trim()) return;

            save.disabled = true;

            const values = {
                title: title.value.trim(),
                description: description.value.trim()
            };

            try {
                const result = quest
                    ? await window.girlsDb.from("sidequests")
                        .update(values)
                        .eq("id", quest.id)
                        .select("id")
                        .single()

                    : await window.girlsDb.from("sidequests")
                        .insert(values);

                if (result.error) throw result.error;

                if (request === viewId) {
                    showSidequests();
                }

            } catch (error) {
                alert("Błąd: " + error.message);
                save.disabled = false;
            }
        };
    }

    async function showQuest(id) {
        const request = ++viewId;

        sidequests.textContent = "Wczytywanie...";

        try {
            const { data: quest, error } = await window.girlsDb
                .from("sidequests")
                .select("*")
                .eq("id", id)
                .single();

            if (request !== viewId) return;
            if (error) throw error;

            renderQuest(quest);

        } catch (error) {
            if (request === viewId) {
                sidequests.textContent = "Błąd: " + error.message;
            }
        }
    }

    function renderQuest(quest) {
        sidequests.replaceChildren();

        const back = action("❮ Wróć", showSidequests);
        const edit = action("Edytuj", () => showEditor(quest));

        const title = document.createElement("h3");
        title.style.color = "#c52380";
        title.textContent = quest.title;

        const description = document.createElement("div");

        description.style.cssText = `
            white-space: pre-wrap;
            overflow-wrap: anywhere;
            margin: 15px 0;
        `;

        description.textContent = quest.description || "Brak opisu.";

        const request = viewId;

const completion = document.createElement("label");

completion.style.cssText = `
    display: flex;
    align-items: center;
    gap: 7px;
    color: #c52380;
    cursor: pointer;
`;

const check = document.createElement("input");

check.type = "checkbox";
check.checked = Boolean(quest.completed_on);
check.style.accentColor = "#c52380";

const completionText = document.createElement("span");

completionText.textContent = quest.completed_on
    ? "Zrobione — " + quest.completed_on.split("-").reverse().join(".")
    : "Zrobione";

completion.append(check, completionText);

check.onchange = async () => {
    check.disabled = true;

    const now = new Date();

    const today =
        now.getFullYear() + "-" +
        String(now.getMonth() + 1).padStart(2, "0") + "-" +
        String(now.getDate()).padStart(2, "0");

    const { error } = await window.girlsDb
        .from("sidequests")
        .update({
            completed_on: check.checked ? today : null
        })
        .eq("id", quest.id)
        .select("id")
        .single();

    if (request !== viewId) return;

    if (error) {
        alert("Błąd: " + error.message);
        check.checked = Boolean(quest.completed_on);
        check.disabled = false;
    } else {
        showQuest(quest.id);
    }
};

const remove = action("Usuń", async () => {
    if (!confirm("Czy na pewno usunąć ten sidequest?")) return;

    remove.disabled = true;

    let deleted = false;

    try {
        const { data: removedQuest, error } = await window.girlsDb
            .from("sidequests")
            .delete()
            .eq("id", quest.id)
            .select("id, proof_path")
            .single();

        if (error) throw error;

        deleted = true;

        if (removedQuest.proof_path) {
            const { error: storageError } = await window.girlsDb
                .storage
                .from("sidequest-proofs")
                .remove([removedQuest.proof_path]);

            if (storageError) throw storageError;
        }

        if (request === viewId) {
            showSidequests();
        }

    } catch (error) {
        if (request !== viewId) return;

        if (deleted) {
            alert("Quest usunięty, ale nie udało się usunąć zdjęcia.");
            showSidequests();
        } else {
            alert("Błąd: " + error.message);
            remove.disabled = false;
        }
    }
});

sidequests.append(back, edit, remove, title, completion, description);
renderProof(quest, request);
    }
function renderProof(quest, request) {
    const box = document.createElement("div");

    box.style.cssText = `
        border: 1px solid #d78ab6;
        margin-top: 20px;
        background: white;
    `;

    const heading = document.createElement("div");
    heading.className = "panel-title";
    heading.textContent = "📸 Fotorelacja";

    const body = document.createElement("div");
    body.style.padding = "12px";

    const photoArea = document.createElement("div");

    photoArea.style.cssText = `
        margin-bottom: 12px;
        color: #a87995;
    `;

    photoArea.textContent = quest.proof_path
        ? "Wczytywanie zdjęcia..."
        : "Nie dodano jeszcze zdjęcia.";

    const proofInput = document.createElement("input");

    proofInput.type = "file";
    proofInput.accept = "image/jpeg,image/png,image/webp,image/gif";
    proofInput.style.marginBottom = "8px";

    const proofSave = action(
        quest.proof_path ? "Wymień zdjęcie" : "Dodaj zdjęcie",
        () => {}
    );

    proofSave.disabled = true;

    const proofStatus = document.createElement("div");

    proofStatus.style.cssText = `
        font-size: 11px;
        color: #c52380;
        margin-top: 8px;
    `;

    const bucket = window.girlsDb.storage.from("sidequest-proofs");
proofSave.disabled = false;

proofSave.onclick = async () => {
    const file = proofInput.files[0];

    if (!file) {
        proofStatus.textContent = "Najpierw wybierz zdjęcie.";
        return;
    }

    const extensions = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
        "image/gif": "gif"
    };

    if (!extensions[file.type]) {
        proofStatus.textContent = "Nieobsługiwany format zdjęcia.";
        return;
    }

    proofSave.disabled = true;
    proofInput.disabled = true;

    proofStatus.textContent = "Zapisywanie zdjęcia...";

    let newPath = null;
    let attached = false;

    try {
        let uploadFile = file;

        if (file.type === "image/jpeg" || file.type === "image/png") {
            const bitmap = await createImageBitmap(file);

            try {
                const scale = Math.min(
                    1,
                    1600 / Math.max(bitmap.width, bitmap.height)
                );

                const canvas = document.createElement("canvas");

                canvas.width = Math.max(1, Math.round(bitmap.width * scale));
                canvas.height = Math.max(1, Math.round(bitmap.height * scale));

                canvas.getContext("2d").drawImage(
                    bitmap, 0, 0, canvas.width, canvas.height
                );

                const compressed = await new Promise(resolve => {
                    canvas.toBlob(resolve, "image/webp", 0.8);
                });

                if (compressed && extensions[compressed.type] &&
                    (compressed.size < file.size || scale < 1)) {
                    uploadFile = compressed;
                }

            } finally {
                bitmap.close();
            }
        }

        if (uploadFile.size > 10 * 1024 * 1024) {
            throw new Error("Zdjęcie przekracza 10 MB.");
        }

        newPath = quest.id + "/" +
            crypto.randomUUID() + "." + extensions[uploadFile.type];

        const { error: uploadError } = await bucket.upload(
            newPath,
            uploadFile,
            {
                contentType: uploadFile.type,
                upsert: false
            }
        );

        if (uploadError) throw uploadError;

        let update = window.girlsDb
            .from("sidequests")
            .update({ proof_path: newPath })
            .eq("id", quest.id);

        update = quest.proof_path
            ? update.eq("proof_path", quest.proof_path)
            : update.is("proof_path", null);

        const { data: updated, error: updateError } =
            await update.select("id").maybeSingle();

        if (updateError) throw updateError;

        if (!updated) {
            throw new Error("Zdjęcie zostało w międzyczasie zmienione. Odśwież quest.");
        }

        attached = true;

        if (quest.proof_path) {
            const { error: oldError } = await bucket.remove([
                quest.proof_path
            ]);

            if (oldError) {
                console.error(oldError);

                if (request === viewId) {
                    alert("Nowe zdjęcie zapisano, ale nie udało się usunąć starego pliku.");
                }
            }
        }

        if (request === viewId) {
            showQuest(quest.id);
        }

    } catch (error) {
        if (newPath && !attached) {
            try {
                const { data: current, error: checkError } =
                    await window.girlsDb
                        .from("sidequests")
                        .select("proof_path")
                        .eq("id", quest.id)
                        .maybeSingle();

                if (!checkError && current?.proof_path !== newPath) {
                    await bucket.remove([newPath]);
                }
            } catch (cleanupError) {
                console.error(cleanupError);
            }
        }

        if (request === viewId) {
            proofStatus.textContent = "Błąd: " + error.message;
        }

    } finally {
        if (request === viewId) {
            proofInput.disabled = false;
            proofSave.disabled = false;
        }
    }
};
    if (quest.proof_path) {
        bucket.download(quest.proof_path)
            .then(({ data, error }) => {
                if (request !== viewId) return;
                if (error) throw error;

                const photo = document.createElement("img");

                photo.alt = "Fotorelacja z sidequesta";

                photo.style.cssText = `
                    display: block;
                    max-width: 100%;
                    max-height: 450px;
                    object-fit: contain;
                    margin: 0 auto;
                `;

                const url = URL.createObjectURL(data);

                photo.onload = () => URL.revokeObjectURL(url);
                photo.onerror = () => URL.revokeObjectURL(url);
                photo.src = url;

                photoArea.replaceChildren(photo);
            })
            .catch(error => {
                if (request === viewId) {
                    photoArea.textContent = "Nie udało się wczytać zdjęcia.";
                }
            });
    }

    body.append(photoArea, proofInput, proofSave, proofStatus);
if (quest.proof_path) {
    const removeProof = action("Usuń zdjęcie", async () => {
        if (proofSave.disabled) return;
        if (!confirm("Usunąć zdjęcie z fotorelacji?")) return;

        removeProof.disabled = true;
        proofSave.disabled = true;
        proofInput.disabled = true;

        let detached = false;

        try {
            const { data: updated, error } = await window.girlsDb
                .from("sidequests")
                .update({ proof_path: null })
                .eq("id", quest.id)
                .eq("proof_path", quest.proof_path)
                .select("id")
                .maybeSingle();

            if (error) throw error;

            if (!updated) {
                throw new Error("Zdjęcie zostało w międzyczasie zmienione.");
            }

            detached = true;

            const { error: storageError } = await bucket.remove([
                quest.proof_path
            ]);

            if (storageError) throw storageError;

            if (request === viewId) {
                showQuest(quest.id);
            }

        } catch (error) {
            if (request !== viewId) return;

            if (detached) {
                alert("Zdjęcie usunięto z questa, ale nie udało się usunąć pliku.");
                showQuest(quest.id);
                return;
            }

            proofStatus.textContent = "Błąd: " + error.message;

            removeProof.disabled = false;
            proofSave.disabled = false;
            proofInput.disabled = false;
        }
    });

    body.insertBefore(removeProof, proofStatus);
}
    box.append(heading, body);
    sidequests.appendChild(box);
}
    function hideSidequests() {
        viewId++;
        sidequests.hidden = true;
        sidequests.replaceChildren();
    }

    menuButton.addEventListener("click", showSidequests);

    document.querySelectorAll("nav button").forEach(button => {
        if (button !== menuButton) {
            button.addEventListener("click", hideSidequests);
        }
    });

    window.girlsDb.auth.onAuthStateChange((event, session) => {
        if (!session) hideSidequests();
    });

})();