import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";

import {
    MDXEditor,
    headingsPlugin,
    listsPlugin,
    quotePlugin,
    imagePlugin,
    thematicBreakPlugin,
    markdownShortcutPlugin,
    linkPlugin,
    toolbarPlugin,
    UndoRedo,
    BoldItalicUnderlineToggles,
    BlockTypeSelect,
    CreateLink,
    ListsToggle,
    InsertThematicBreak,
    InsertImage,
} from "@mdxeditor/editor";

import "@mdxeditor/editor/style.css";

const API_URL = "http://localhost:5001";

const CreateNewProject = () => {
    const { id } = useParams();
		

		const [project, setProject] = useState(null);
		const [loading, setLoading] = useState(true);
		const [saving, setSaving] = useState(false);
		const [error, setError] = useState("");
    const [saveMessage, setSaveMessage] = useState("");
    

    // Retrieve project from MongoDB
        useEffect(() => {
            const fetchProject = async () => {
                try {
                    setLoading(true);
                    setError("");
    
                    const response = await fetch(
                        `${API_URL}/api/projects/${encodeURIComponent(id)}`,
                    );
    
                    if (!response.ok) {
                        throw new Error("Unable to retrieve project.");
                    }
    
                    const data = await response.json();
                    setProject(data);
                } catch (error) {
                    console.error("Fetch project error:", error);
                    setError(error.message);
                } finally {
                    setLoading(false);
                }
            };
    
            if (id) {
                fetchProject();
            } else {
                setError("No project ID was provided in the route.");
                setLoading(false);
            }
        }, [id]);
    
    return (
            <main className="min-h-screen bg-gray-50 px-4 py-10 md:px-10">
                <div className="mx-auto max-w-6xl">
                    {/* Page Header */}
                    <header className="mb-8">
                        <Link
                            to="/portfolio-react/admin"
                            className="mb-5 inline-block text-blue-700 hover:underline"
                        >
                            ← Back to Admin Dashboard
                        </Link>
    
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
                                    {project.name}
                                </h1>
                            </div>
    
                            <button
                                onClick={handleSave}
                                disabled={saving}
                                className="rounded-xl bg-blue-700 px-7 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:opacity-50"
                            >
                                {saving ? "Saving..." : "Save Changes"}
                            </button>
                        </div>
                    </header>
    
                    {/* Project Information */}
                    <section className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
                        <h2 className="mb-4 text-xl font-bold">Project Information</h2>
    
                        <p className="mb-3 text-gray-600">
                            <strong>Project:</strong>
                            <MDXEditor
                                key={project.name}
                                ref={nameEditorRef}
                                markdown={project.name || ""}
                                spellCheck={true}
                                contentEditableClassName="prose max-w-none min-h-[50px] p-6 border-grey border-[2px]"
                                plugins={[
                                    headingsPlugin(),
                                    quotePlugin(),
                                    thematicBreakPlugin(),
                                    markdownShortcutPlugin(),
    
                                    toolbarPlugin({
                                        toolbarContents: () => (
                                            <>
                                                <UndoRedo />
                                                <BlockTypeSelect />
                                                <BoldItalicUnderlineToggles />
                                            </>
                                        ),
                                    }),
                                ]}
                            />
                        </p>
    
                        <p className="mb-3 text-gray-600">
                            <strong>Title:</strong>
                            <MDXEditor
                                key={project.title}
                                ref={titleEditorRef}
                                markdown={project.title || ""}
                                spellCheck={true}
                                contentEditableClassName="prose max-w-none min-h-[50px] p-6 border-grey border-[2px]"
                                plugins={[
                                    headingsPlugin(),
                                    quotePlugin(),
                                    thematicBreakPlugin(),
                                    markdownShortcutPlugin(),
    
                                    toolbarPlugin({
                                        toolbarContents: () => (
                                            <>
                                                <UndoRedo />
                                                <BlockTypeSelect />
                                                <BoldItalicUnderlineToggles />
                                            </>
                                        ),
                                    }),
                                ]}
                            />
                        </p>
    
                        
                        <p className="mb-3 text-gray-600">
                            <strong>Summary:</strong>
                            <MDXEditor
                                key={project.summary}
                                ref={summaryEditorRef}
                                markdown={project.summary || ""}
                                spellCheck={true}
                                contentEditableClassName="prose max-w-none min-h-[150px] p-6 border-grey border-[2px]"
                                plugins={[
                                    listsPlugin(),
                                    quotePlugin(),
                                    thematicBreakPlugin(),
                                    markdownShortcutPlugin(),
    
                                    toolbarPlugin({
                                        toolbarContents: () => (
                                            <>
                                                <UndoRedo />
                                                <BlockTypeSelect />
                                                <BoldItalicUnderlineToggles />
                                                <ListsToggle />
                                                <CreateLink />
                                                <InsertThematicBreak />
                                            </>
                                        ),
                                    }),
                                ]}
                            />
                        </p>
    
                        {project.url && (
                            <p className="break-all text-gray-600">
                                <strong>Project URL:</strong>{" "}
                                <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-blue-700 underline"
                                >
                                    <MDXEditor
                                        key={project.url}
                                        ref={linkEditorRef}
                                        markdown={project.url || ""}
                                        spellCheck={true}
                                        contentEditableClassName="prose max-w-none min-h-[50px] p-6 border-grey border-[2px]"
                                        plugins={[
                                            headingsPlugin(),
                                            quotePlugin(),
                                            thematicBreakPlugin(),
                                            markdownShortcutPlugin(),
    
                                            toolbarPlugin({
                                                toolbarContents: () => (
                                                    <>
                                                        <UndoRedo />
                                                        <BlockTypeSelect />
                                                        <BoldItalicUnderlineToggles />
                                                        <CreateLink />
                                                    </>
                                                ),
                                            }),
                                        ]}
                                    />
                                </a>
                            </p>
                        )}
                    </section>
    
                    {/* Markdown Editor */}
                    <section className="rounded-2xl bg-white p-4 shadow-sm md:p-8">
                        <div className="mb-5">
                            <h2 className="text-2xl font-bold">Case Study Content</h2>
    
                            <p className="mt-2 text-sm text-gray-500">
                                Use the toolbar to add headings, format text, create lists, and
                                insert links.
                            </p>
                        </div>
    
                        <article className="min-h-[600px] overflow-hidden rounded-xl border border-gray-300">
                            <MDXEditor
                                key={project.title}
                                ref={contentEditorRef}
                                markdown={project.content || ""}
                                spellCheck={true}
                                contentEditableClassName="prose max-w-none min-h-[550px] p-6"
                                plugins={[
                                    headingsPlugin(),
                                    listsPlugin(),
                                    quotePlugin(),
                                    thematicBreakPlugin(),
                                    markdownShortcutPlugin(),
                                    linkPlugin(),
                                    imagePlugin({
                                        imageUploadHandler,
                                    }),
    
                                    toolbarPlugin({
                                        toolbarContents: () => (
                                            <>
                                                <UndoRedo />
                                                <BlockTypeSelect />
                                                <BoldItalicUnderlineToggles />
                                                <ListsToggle />
                                                <CreateLink />
                                                <InsertThematicBreak />
                                                <InsertImage />
                                            </>
                                        ),
                                    }),
                                ]}
                            />
                        </article>
    
                        {/* Save Feedback */}
                        {saveMessage && (
                            <p className="mt-4 font-medium text-green-700">{saveMessage}</p>
                        )}
    
                        {error && <p className="mt-4 text-red-600">{error}</p>}
    
                        <div className="mt-6 flex justify-end">
                            <button
                                onClick={handleSave}
                                disabled={saving}
                                className="rounded-xl bg-blue-700 px-8 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:opacity-50"
                            >
                                {saving ? "Saving..." : "Save Case Study"}
                            </button>
                        </div>
                    </section>
                </div>
            </main>
        );
}

export default CreateNewProject;