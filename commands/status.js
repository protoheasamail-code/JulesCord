const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            let statusText = "AGENTS.md not found. Seems I haven't written it yet!";
            if (fs.existsSync(agentsMdPath)) {
                const fullText = fs.readFileSync(agentsMdPath, 'utf8');

                // Discord limits messages to 2000 characters.
                // Truncate to 1800 to be safe and add a suffix if truncated.
                if (fullText.length > 1800) {
                    statusText = fullText.substring(0, 1800) + '\n\n... [Truncated due to Discord message length limits]';
                } else {
                    statusText = fullText;
                }
            }

            await interaction.editReply({
                content: `Here is my current build status, straight from my memory:\n\n\`\`\`md\n${statusText}\n\`\`\``
            });

        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true }).catch(e => console.error(sanitizeError(e)));
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true }).catch(e => console.error(sanitizeError(e)));
            }
        }
    },
};
