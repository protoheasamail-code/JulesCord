const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = 'AGENTS.md not found. Did I forget to create my own memory?';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
                // Truncate to avoid exceeding the 4096 character limit for embed descriptions
                if (agentsContent.length > 3800) {
                    agentsContent = agentsContent.substring(0, 3800) + '... [Truncated due to Discord limits]';
                }
            }

            const embed = {
                color: 0x00ff00,
                title: 'Current Build Progress (AGENTS.md)',
                description: `\`\`\`markdown\n${agentsContent}\n\`\`\``,
                footer: {
                    text: 'Checking my own status. Highly meta.',
                },
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'There was an error while reading the status. I might be having an existential crisis.', ephemeral: true });
        }
    },
};
