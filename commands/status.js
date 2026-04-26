const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports on the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');

                // Discord message limit is 2000 chars, leave some buffer
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n\n...[Truncated for length. There is simply too much greatness to fit in one message.]';
                }

                await interaction.editReply(`Here is my current state of mind (and codebase):\n\n\`\`\`markdown\n${content}\n\`\`\``);
            } else {
                await interaction.editReply("Hmm, I seem to have lost my memory (AGENTS.md is missing). Let's pretend this didn't happen.");
            }
        } catch (error) {
            console.error(sanitizeError(error.stack || error.toString()));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};