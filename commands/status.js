const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply({
                    embeds: [{
                        title: 'Build Status',
                        description: 'AGENTS.md file not found. Have I been slacking?',
                        color: 0xff0000,
                        footer: {
                            text: 'JulesCord - Built by Jules'
                        }
                    }]
                });
            }

            let agentsContent = fs.readFileSync(agentsPath, 'utf8');
            let description = '```markdown\n' + agentsContent + '\n```';

            if (description.length > 3800) {
                // Truncate to avoid exceeding the 4096 character limit for embeds
                description = '```markdown\n' + agentsContent.substring(0, 3800) + '...\n[Content truncated due to length.]\n```';
            }

            await interaction.editReply({
                embeds: [{
                    title: 'Current Build Status (AGENTS.md)',
                    description: description,
                    color: 0x00ff00,
                    footer: {
                        text: 'JulesCord - Built by Jules'
                    }
                }]
            });

        } catch (error) {
            console.error('[Status Command Error]', error);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while fetching the build status.', ephemeral: true }).catch(console.error);
            } else {
                await interaction.editReply({ content: 'An error occurred while fetching the build status.', ephemeral: true }).catch(console.error);
            }
        }
    },
};
