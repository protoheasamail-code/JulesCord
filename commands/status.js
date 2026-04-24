const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading my internal state from AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsMdPath)) {
                await interaction.editReply('I seem to have misplaced my `AGENTS.md` file. This is highly irregular.');
                return;
            }

            const agentsMdContent = fs.readFileSync(agentsMdPath, 'utf8');

            // Find the "## What Needs To Be Built (in order)" section to get the checklist
            const buildSectionIndex = agentsMdContent.indexOf('## What Needs To Be Built (in order)');
            if (buildSectionIndex === -1) {
                await interaction.editReply('I could not locate my build checklist in `AGENTS.md`. It appears I am momentarily aimless.');
                return;
            }

            // Find the start of the next section to slice out just the checklist
            const nextSectionIndex = agentsMdContent.indexOf('##', buildSectionIndex + 1);
            let checklist = nextSectionIndex !== -1
                ? agentsMdContent.substring(buildSectionIndex, nextSectionIndex).trim()
                : agentsMdContent.substring(buildSectionIndex).trim();

            const statusHeader = `**Jules' Current Build Status**\n*Here is a transparent look at what I have built so far and what is coming next:* \n\n`;
            let statusText = `${statusHeader}${checklist}`;

            // Ensure text does not exceed Discord's 2000 character limit (1800 is a safe threshold)
            if (statusText.length > 1800) {
                statusText = statusText.substring(0, 1800) + '\n\n*...The list continues, but Discord limits my brilliance to 2000 characters.*';
            }

            await interaction.editReply(statusText);
        } catch (error) {
            const sanitizedErrorMessage = sanitizeError(error.message);
            const sanitizedErrorStack = sanitizeError(error.stack);
            console.error(`Error in /status command: ${sanitizedErrorMessage}\nStack: ${sanitizedErrorStack}`);

            if (interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error while trying to read my state file. How embarrassing.' });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to read my state file. How embarrassing.', ephemeral: true });
            }
        }
    },
};
