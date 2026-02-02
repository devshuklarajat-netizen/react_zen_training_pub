import MOCK_PROJECTS from "./MockProjects";

function ProjectPage()
{
    return(
        <>
        <h1>Project Page</h1>
        <pre>
            {JSON.stringify(MOCK_PROJECTS,null,2)}
        </pre>
        </>
    ) 
}
export default ProjectPage;