const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply("I couldn't find my AGENTS.md file. Seems I'm having amnesia.");
                return;
            }

            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Find the "What Needs To Be Built" section
            const startStr = '## What Needs To Be Built (in order)';
            const endStr = '## Rules';

            let statusText = "Here is my current project state:\n\n";

            const startIndex = agentsContent.indexOf(startStr);
            const endIndex = agentsContent.indexOf(endStr);

            if (startIndex !== -1 && endIndex !== -1 && endIndex > startIndex) {
                let checklist = agentsContent.substring(startIndex, endIndex).trim();

                // Keep it under 1800 characters to prevent API limits
                if (checklist.length > 1700) {
                     checklist = checklist.substring(0, 1700) + '... [Truncated due to length]';
                }

                statusText += "```markdown\n" + checklist + "\n```";
            } else {
                 statusText += "I read my AGENTS.md file but couldn't parse my checklist correctly.";

                 // If parsing fails, just send the first chunk of the file
                 if (agentsContent.length > 1700) {
                     agentsContent = agentsContent.substring(0, 1700) + '... [Truncated due to length]';
                 }
                 statusText += "\n\n```markdown\n" + agentsContent + "\n```";
            }

            await interaction.editReply(statusText);

        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error while executing this command!' });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
