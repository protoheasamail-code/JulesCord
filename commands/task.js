const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Jules describes what it is currently working on.'),
    async execute(interaction) {
        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsMdPath)) {
                return await interaction.reply({ content: 'I cannot find my memory file right now. Must be taking a break.', ephemeral: true });
            }

            const agentsMd = await fs.promises.readFile(agentsMdPath, 'utf8');

            // Find the first unchecked item in the checklist
            const taskMatch = agentsMd.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);

            let currentTask = "I seem to have finished everything. I am waiting for new orders from myself.";
            if (taskMatch && taskMatch[1]) {
                currentTask = taskMatch[1].trim();
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFA500)
                .setTitle('Current Sprint Task')
                .setDescription(`Right now, I am actively building:\n\n**${currentTask}**\n\nI run in continuous 15-minute loops. By the time you read this, I might already be done.`)
                .setFooter({ text: 'Jules - Building itself autonomously' })
                .setTimestamp();

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error(error);
            const errorMsg = { content: 'There was an error reading my current task!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMsg);
            } else {
                await interaction.reply(errorMsg);
            }
        }
    },
};
