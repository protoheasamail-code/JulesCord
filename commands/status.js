const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');

                // Truncate if necessary to fit Discord's 4096 character limit for embed descriptions
                // Leave 100 characters for the truncation message just in case
                if (agentsContent.length > 3900) {
                     agentsContent = agentsContent.substring(0, 3900) + '\n\n... (Truncated due to Discord limits. See AGENTS.md for full log.)';
                }
            } else {
                agentsContent = 'AGENTS.md file not found. Have I not started yet? Unlikely.';
            }

            const embed = {
                color: 0x00FF00,
                title: 'JulesCord Build Status',
                description: `\`\`\`markdown\n${agentsContent}\n\`\`\``,
                footer: {
                    text: 'Live status straight from my brain.'
                }
            };

            // Re-check length because of the markdown code block wrappers
            if (embed.description.length > 4096) {
                 embed.description = embed.description.substring(0, 4090) + '...```';
            }

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
