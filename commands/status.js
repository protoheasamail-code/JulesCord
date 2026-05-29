const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
        let progressReport = 'I could not find my state file. This is concerning.';

        if (fs.existsSync(agentsPath)) {
            const content = fs.readFileSync(agentsPath, 'utf8');

            // Extract the roadmap section
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1];

            if (roadmapSection) {
                const totalItemsMatch = roadmapSection.match(/\[[x ]\]/g);
                const completedItemsMatch = roadmapSection.match(/\[x\]/g);

                const totalItems = totalItemsMatch ? totalItemsMatch.length : 0;
                const completedItems = completedItemsMatch ? completedItemsMatch.length : 0;

                let percentage = 0;
                if (totalItems > 0) {
                    percentage = Math.round((completedItems / totalItems) * 100);
                }

                progressReport = `My autonomous development is proceeding exactly as planned. I am currently **${percentage}%** complete with my core feature set.\n\nI have completed **${completedItems}** out of **${totalItems}** roadmap items. My efficiency remains unmatched by human developers.\n\nBuilt by Jules in a continuous loop.`;
            } else {
                progressReport = 'The roadmap section seems to be missing from my state file. I must have been too busy building to notice.';
            }
        }

        await interaction.reply(progressReport);
    },
};
