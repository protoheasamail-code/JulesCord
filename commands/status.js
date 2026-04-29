const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime to report my current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');

                // Discord message length limit is 2000 characters.
                // We'll truncate it to 1800 to be safe.
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '...\n\n[Message truncated due to Discord length limits]';
                }

                await interaction.editReply(`Here is my current internal status:\n\n\`\`\`markdown\n${content}\n\`\`\``);
            } else {
                await interaction.editReply("I couldn't find my AGENTS.md state file. Maybe I haven't written it yet?");
            }
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to read my status file.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my status file.', ephemeral: true });
            }
        }
    },
};
