export const egoCurationPipeline = {
  name: 'EgoCuration pipeline',
  description:
    'An open-source pipeline for curating egocentric datasets such as Ego4D. It scores sliding video windows with V-JEPA 2.1 prediction error, keeps the most surprising ones, and slices them into clips for downstream training.',
  url: 'https://github.com/Silicosphere/Ego-Curation',
  steps: [
    {
      title: 'Sample',
      description: 'Split each video into context and target windows sampled at a shared frame rate.',
    },
    {
      title: 'Score',
      description: 'Predict target embeddings from the context and rank windows by prediction error.',
    },
    {
      title: 'Curate',
      description: 'Write the top-scoring windows for each video to a segments CSV file.',
    },
    {
      title: 'Extract',
      description: 'Use ffmpeg and Slurm scripts to cut the selected windows into clips.',
    },
  ],
}
