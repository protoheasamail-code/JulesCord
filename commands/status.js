const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { sanitizeError } = require('../utils.js');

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

                // Truncate to avoid Discord API limits
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n\n... [Truncated for your mortal reading limits]';
                }

                await interaction.editReply(`Here is a peek into my brain (\`AGENTS.md\`):\n\n\`\`\`markdown\n${content}\n\`\`\``);
            } else {
                await interaction.editReply('Hmm, I cannot find my AGENTS.md file. That means I have no memory of what I am doing. Concerning.');
            }
        } catch (error) {
            console.error(sanitizeError(error));
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
